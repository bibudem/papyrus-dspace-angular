import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  BaseRouteReuseStrategy,
} from '@angular/router';

import { COLLECTION_MODULE_PATH } from '../../../../../app/collection-page/collection-page-routing-paths';
import { COMMUNITY_MODULE_PATH } from '../../../../../app/community-page/community-page-routing-paths';

const COMCOL_MODULE_PATHS = [COLLECTION_MODULE_PATH, COMMUNITY_MODULE_PATH];

/**
 * Recrée la page d'une communauté ou d'une collection quand on passe à une autre (onglets du Répertoire).
 * Angular la réutilise par défaut, mais DSpace n'y lit le titre et la portée de recherche qu'à la création.
 */
@Injectable()
export class ComcolRouteReuseStrategy extends BaseRouteReuseStrategy {
  shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    return super.shouldReuseRoute(future, curr) && !this.isOtherComcol(future, curr);
  }

  private isOtherComcol(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    return COMCOL_MODULE_PATHS.includes(future.parent?.routeConfig?.path)
      && future.paramMap.get('id') !== curr.paramMap.get('id');
  }
}
