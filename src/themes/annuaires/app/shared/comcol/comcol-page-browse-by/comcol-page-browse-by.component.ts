import { AsyncPipe } from '@angular/common';
import {
  Component,
  Inject,
  inject,
  OnInit,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  EventType,
  NavigationEnd,
  Router,
  RouterLink,
  Scroll,
} from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import {
  combineLatest,
  Observable,
} from 'rxjs';
import {
  distinctUntilChanged,
  filter,
  map,
  startWith,
} from 'rxjs/operators';

import { getCollectionPageRoute } from '../../../../../../app/collection-page/collection-page-routing-paths';
import { getCommunityPageRoute } from '../../../../../../app/community-page/community-page-routing-paths';
import { DSONameService } from '../../../../../../app/core/breadcrumbs/dso-name.service';
import { BrowseService } from '../../../../../../app/core/browse/browse.service';
import { CollectionDataService } from '../../../../../../app/core/data/collection-data.service';
import { PaginatedList } from '../../../../../../app/core/data/paginated-list.model';
import { RemoteData } from '../../../../../../app/core/data/remote-data';
import { BrowseDefinition } from '../../../../../../app/core/shared/browse-definition.model';
import { Collection } from '../../../../../../app/core/shared/collection.model';
import { getFirstCompletedRemoteData } from '../../../../../../app/core/shared/operators';
import {
  ComcolPageBrowseByComponent as BaseComponent,
  ComColPageNavOption,
} from '../../../../../../app/shared/comcol/comcol-page-browse-by/comcol-page-browse-by.component';
import { isNotEmpty } from '../../../../../../app/shared/empty.util';
import {
  APP_CONFIG,
  AppConfig,
} from '../../../../../../config/app-config.interface';
import { getDirectoryUuid } from '../../../../../montreal/app/shared/directory-route';

/**
 * Onglets « Parcourir » masqués : peu pertinents pour un annuaire de personnes/unités (filtrage côté client,
 * backend hors de notre contrôle). Id = "browse_" + id de GET /server/api/discover/browses.
 */
const HIDDEN_OPTION_IDS = [
  'browse_title',
  'browse_advisor',
  'browse_dateissued',
  'browse_author',
  'browse_discipline',
  'browse_affiliation',
];

/** Libellés propres à l'annuaire, pour ne pas toucher aux clés i18n partagées avec le reste du site. */
const RELABELED_OPTIONS: Readonly<Record<string, string>> = {
  browse_subject: 'papyrus.annuaires.browse.keywords',
};

/**
 * Un onglet par collection du Répertoire, vers sa recherche, à la place de « Communautés et collections ».
 * Collections reconnues par leur type d'entité plutôt que par UUID, pour suivre les environnements.
 */
const COLLECTION_TAB_LABELS: Readonly<Record<string, string>> = {
  Person: 'papyrus.annuaires.browse.persons',
  OrgUnit: 'papyrus.annuaires.browse.units',
};
const COLLECTION_TAB_ORDER = Object.keys(COLLECTION_TAB_LABELS);

/**
 * Barre « Parcourir » du Répertoire, identique sur la communauté et ses collections :
 * Recherche de la communauté, recherche de chaque collection, puis les index de parcours conservés.
 * Remplace ngOnInit de la classe de base, dont elle reprend l'ouverture sur l'onglet Recherche.
 */
@Component({
  selector: 'ds-base-comcol-page-browse-by',
  styleUrls: ['../../../../../../app/shared/comcol/comcol-page-browse-by/comcol-page-browse-by.component.scss'],
  templateUrl: '../../../../../../app/shared/comcol/comcol-page-browse-by/comcol-page-browse-by.component.html',
  imports: [
    AsyncPipe,
    FormsModule,
    RouterLink,
    TranslateModule,
  ],
})
export class ComcolPageBrowseByComponent extends BaseComponent implements OnInit {

  private readonly collectionService = inject(CollectionDataService);
  private readonly dsoNameService = inject(DSONameService);

  constructor(
    @Inject(APP_CONFIG) appConfig: AppConfig,
    router: Router,
    private browseServiceRef: BrowseService,
  ) {
    super(appConfig, router, browseServiceRef);
  }

  ngOnInit(): void {
    const directoryId = getDirectoryUuid(this.appConfig) ?? (this.contentType === 'community' ? this.id : undefined);
    if (!directoryId) {
      super.ngOnInit();
      return;
    }
    const directoryRoute = getCommunityPageRoute(directoryId);
    const ownRoute = this.contentType === 'collection' ? getCollectionPageRoute(this.id) : getCommunityPageRoute(this.id);

    this.allOptions$ = combineLatest([
      this.browseServiceRef.getBrowseDefinitions().pipe(getFirstCompletedRemoteData()),
      this.collectionOptions(directoryId),
    ]).pipe(
      map(([browseDefListRD, collectionOptions]: [RemoteData<PaginatedList<BrowseDefinition>>, ComColPageNavOption[]]) => [
        { id: 'search', label: 'collection.page.browse.search.head', routerLink: `${directoryRoute}/search` },
        ...collectionOptions,
        ...(browseDefListRD.hasSucceeded ? browseDefListRD.payload.page : []).map((config: BrowseDefinition) => ({
          id: `browse_${config.id}`,
          label: `browse.comcol.by.${config.id}`,
          routerLink: `${directoryRoute}/browse/${config.id}`,
        })),
      ]
        .filter((option) => !HIDDEN_OPTION_IDS.includes(option.id))
        .map((option) => RELABELED_OPTIONS[option.id] ? { ...option, label: RELABELED_OPTIONS[option.id] } : option),
      ),
    );

    // Adresse sans onglet : ouverte sur sa recherche (defaultBrowseTab: search).
    this.subs.push(combineLatest([
      this.allOptions$,
      this.router.events.pipe(
        startWith(this.router),
        filter((next: Router|Scroll) => (isNotEmpty((next as Router)?.url) || (next as Scroll)?.type === EventType.Scroll)),
        map((next: Router|Scroll) => (next as Router)?.url || ((next as Scroll).routerEvent as NavigationEnd).urlAfterRedirects),
        distinctUntilChanged(),
      ),
    ]).subscribe(([navOptions, url]: [ComColPageNavOption[], string]) => {
      const path = url?.split('?')[0];
      if (path === ownRoute) {
        void this.router.navigate([`${ownRoute}/search`], { replaceUrl: true });
        return;
      }
      const current = navOptions.find((option) => option.routerLink === path);
      if (current) {
        this.currentOption$.next(current);
      }
    }));
  }

  private collectionOptions(directoryId: string): Observable<ComColPageNavOption[]> {
    return this.collectionService.findByParent(directoryId, { elementsPerPage: 20 }).pipe(
      getFirstCompletedRemoteData(),
      map((rd) => (rd.hasSucceeded ? rd.payload.page : [])
        .map((collection: Collection) => ({ collection, type: collection.firstMetadataValue('dspace.entity.type') }))
        .sort((a, b) => this.collectionRank(a.type) - this.collectionRank(b.type))
        .map(({ collection, type }): ComColPageNavOption => ({
          id: `collection_${collection.uuid}`,
          label: COLLECTION_TAB_LABELS[type] ?? this.dsoNameService.getName(collection),
          routerLink: `${getCollectionPageRoute(collection.uuid)}/search`,
        }))),
    );
  }

  private collectionRank(type: string): number {
    const rank = COLLECTION_TAB_ORDER.indexOf(type);
    return rank === -1 ? COLLECTION_TAB_ORDER.length : rank;
  }
}
