import { AsyncPipe } from '@angular/common';
import {
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import {
  Observable,
  of,
} from 'rxjs';
import {
  catchError,
  map,
} from 'rxjs/operators';

import { FindListOptions } from '../../../../../../../../app/core/data/find-list-options.model';
import { RelationshipDataService } from '../../../../../../../../app/core/data/relationship-data.service';
import { Context } from '../../../../../../../../app/core/shared/context.model';
import { getFirstCompletedRemoteData } from '../../../../../../../../app/core/shared/operators';
import { ViewMode } from '../../../../../../../../app/core/shared/view-mode.model';
import { PersonSearchResultListElementComponent as BaseComponent } from '../../../../../../../../app/entity-groups/research-entities/item-list-elements/search-result-list-elements/person/person-search-result-list-element.component';
import { listableObjectComponent } from '../../../../../../../../app/shared/object-collection/shared/listable-object/listable-object.decorator';
import { TruncatableComponent } from '../../../../../../../../app/shared/truncatable/truncatable.component';
import { TruncatablePartComponent } from '../../../../../../../../app/shared/truncatable/truncatable-part/truncatable-part.component';
import { ThemedThumbnailComponent } from '../../../../../../../../app/thumbnail/themed-thumbnail.component';
import { getOrcidId } from '../../../../../local/orcid/orcid-id';
import { isInactivePerson } from '../../../../../local/utils/udem-status';

/** Carte « chercheur·euse » (vue liste) : unité d'affiliation (ou mention de profil inactif) et badge ORCID. */
@listableObjectComponent('PersonSearchResult', ViewMode.ListElement, Context.Any, 'annuaires')
@Component({
  selector: 'ds-person-search-result-list-element',
  styleUrls: ['./person-search-result-list-element.component.scss'],
  templateUrl: './person-search-result-list-element.component.html',
  imports: [
    AsyncPipe,
    RouterLink,
    ThemedThumbnailComponent,
    TranslateModule,
    TruncatableComponent,
    TruncatablePartComponent,
  ],
})
export class PersonSearchResultListElementComponent extends BaseComponent implements OnInit {

  /** Nom de l'unité d'affiliation (relation isOrgUnitOfPerson), ou null. */
  affiliationName$: Observable<string | null>;

  private readonly relationshipService = inject(RelationshipDataService);

  ngOnInit(): void {
    super.ngOnInit();

    if (this.isInactive) {
      this.affiliationName$ = of(null);
      return;
    }
    const options = Object.assign(new FindListOptions(), { elementsPerPage: 1, currentPage: 1 });
    this.affiliationName$ = this.relationshipService.getRelatedItemsByLabel(this.dso, 'isOrgUnitOfPerson', options).pipe(
      getFirstCompletedRemoteData(),
      map((rd) => {
        const orgUnit = rd.hasSucceeded ? rd.payload?.page?.[0] : undefined;
        return orgUnit ? this.dsoNameService.getName(orgUnit) : null;
      }),
      catchError(() => of(null)),
    );
  }

  get isInactive(): boolean {
    return isInactivePerson(this.dso);
  }

  /** Badge seulement, sans lien vers orcid.org. */
  get hasOrcid(): boolean {
    return !!getOrcidId(this.dso);
  }
}
