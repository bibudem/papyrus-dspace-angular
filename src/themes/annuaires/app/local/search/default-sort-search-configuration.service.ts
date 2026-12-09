import { Injectable } from '@angular/core';

import { SortOptions } from '../../../../../app/core/cache/models/sort-options.model';
import { SearchConfigurationService } from '../../../../../app/core/shared/search/search-configuration.service';
import { SearchConfig } from '../../../../../app/core/shared/search/search-filters/search-config.model';

/**
 * DSpace prend comme tri par défaut le premier tri de la configuration backend. Ce service place en tête
 * le tri choisi par le composant, s'il fait partie des tris proposés ; sinon l'ordre du backend est gardé.
 * Il peut aussi ne garder que certains tris (allowedSortFields), dans l'ordre du backend.
 * Fourni par composant : chaque recherche a ses propres tris.
 */
@Injectable()
export class DefaultSortSearchConfigurationService extends SearchConfigurationService {

  defaultSort: SortOptions | null = null;

  /** Champs de tri à garder parmi ceux du backend, ou null pour tous. */
  allowedSortFields: (backendFields: string[]) => string[] | null = () => null;

  getConfigurationSortOptions(searchConfig: SearchConfig): SortOptions[] {
    const allOptions = super.getConfigurationSortOptions(searchConfig);
    const allowed = this.allowedSortFields(allOptions.map((option) => option.field));
    const filtered = allowed ? allOptions.filter((option) => allowed.includes(option.field)) : allOptions;
    const options = filtered.length > 0 ? filtered : allOptions;
    const preferred = options.find((option) =>
      option.field === this.defaultSort?.field && option.direction === this.defaultSort?.direction);
    return preferred ? [preferred, ...options.filter((option) => option !== preferred)] : options;
  }
}
