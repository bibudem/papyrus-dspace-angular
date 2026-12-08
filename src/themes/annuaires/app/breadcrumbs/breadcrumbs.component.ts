import {
  AsyncPipe,
  NgTemplateOutlet,
} from '@angular/common';
import {
  Component,
  inject,
  OnInit,
} from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
} from '@angular/router';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import {
  filter,
  map,
  startWith,
  switchMap,
  take,
} from 'rxjs/operators';

import { BreadcrumbsComponent as BaseComponent } from '../../../../app/breadcrumbs/breadcrumbs.component';
import { RouteService } from '../../../../app/core/services/route.service';
import { ThemedResultsBackButtonComponent } from '../../../../app/shared/results-back-button/themed-results-back-button.component';
import { VarDirective } from '../../../../app/shared/utils/var.directive';
import { toGivenFamilyOrder } from '../entity-groups/research-entities/person-name';
import { DirectorySearchComponent } from '../shared/directory-search/directory-search.component';
import { PageScrollComponent } from '../shared/page-scroll/page-scroll.component';

/**
 * Fil d'Ariane du thème "annuaires" : bandeau « Répertoire », avec la loupe du répertoire et le bouton
 * "Retour aux résultats" sur la même ligne.
 * Chargé seulement dans la zone de l'annuaire (cf. config.papyrus.yml). Le bouton retour reprend la logique
 * d'ItemComponent : affiché sur les fiches, quand on y arrive depuis une page de résultats.
 */
@Component({
  selector: 'ds-themed-breadcrumbs',
  templateUrl: 'breadcrumbs.component.html',
  styleUrls: ['breadcrumbs.component.scss'],
  imports: [
    AsyncPipe,
    DirectorySearchComponent,
    NgbTooltipModule,
    NgTemplateOutlet,
    PageScrollComponent,
    RouterLink,
    ThemedResultsBackButtonComponent,
    TranslateModule,
    VarDirective,
  ],
})
export class BreadcrumbsComponent extends BaseComponent implements OnInit {
  private readonly routeService = inject(RouteService);
  private readonly router = inject(Router);

  private readonly PREVIOUS_URL_SESSION_KEY = 'annuaire-previous-url';

  /** Chemins depuis lesquels le bouton "Retour aux résultats" a du sens (ceux d'ItemComponent et /communities). */
  private readonly previousRoute = /^(\/home|\/search|\/browse|\/collections|\/communities|\/admin\/search|\/mydspace)/;

  /** Pages d'item, seules à afficher le bouton, comme dans DSpace. */
  private readonly itemPageRoute = /^\/(entities|items)\//;

  private storedPreviousUrl: string;

  /** Affiche ou masque le bouton "Retour aux résultats". */
  showBackButton$: Observable<boolean>;

  /** Retourne à la page de résultats mémorisée (passée en @Input au bouton, d'où la fonction fléchée). */
  back = () => {
    void this.router.navigateByUrl(this.storedPreviousUrl);
  };

  ngOnInit(): void {
    // Même ordre « Prénom Nom » que sur la fiche.
    this.breadcrumbs$ = this.breadcrumbs$.pipe(
      map((breadcrumbs) => breadcrumbs?.map((bc) => this.isPersonPage(bc.url)
        ? { ...bc, text: toGivenFamilyOrder(bc.text) }
        : bc,
      )),
    );

    // Le fil d'Ariane reste affiché d'une page à l'autre : état recalculé à chaque navigation.
    this.showBackButton$ = this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      switchMap(() => this.routeService.getPreviousUrl().pipe(take(1))),
      map((url) => {
        if (!this.itemPageRoute.test(this.router.url)) {
          return false;
        }
        const fromRoute = this.pickAllowedPrevious(url);

        if (fromRoute) {
          this.routeService.storeUrlInSession(this.PREVIOUS_URL_SESSION_KEY, fromRoute);
          this.storedPreviousUrl = fromRoute;
          return true;
        }

        // Page précédente hors résultats (navigation entre fiches, rechargement) : dernière URL mémorisée.
        const storedUrl = this.routeService.getUrlFromSession(this.PREVIOUS_URL_SESSION_KEY);
        if (this.pickAllowedPrevious(storedUrl)) {
          this.storedPreviousUrl = storedUrl;
          return true;
        }

        return false;
      }),
    );
  }

  private isPersonPage(url: string | undefined): boolean {
    return !!url?.startsWith('/entities/person/');
  }

  private pickAllowedPrevious(url: string): string | null {
    return url && this.previousRoute.test(url) ? url : null;
  }
}
