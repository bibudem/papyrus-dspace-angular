import { AsyncPipe } from '@angular/common';
import {
  Component,
  OnInit,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { ComcolPageBrowseByComponent as BaseComponent } from '../../../../../../app/shared/comcol/comcol-page-browse-by/comcol-page-browse-by.component';
import { getDirectoryUuid } from '../../../local/directory-route';

/**
 * Le Répertoire s'ouvre sur l'onglet Recherche ; les autres communautés suivent community.defaultBrowseTab.
 * Placé dans montreal : la page est affichée avant que le thème annuaires soit appliqué.
 */
@Component({
  selector: 'ds-themed-comcol-page-browse-by',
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

  ngOnInit(): void {
    if (this.contentType === 'community' && this.id === getDirectoryUuid(this.appConfig)) {
      this.appConfig = {
        ...this.appConfig,
        community: { ...this.appConfig.community, defaultBrowseTab: 'search' },
      };
    }
    super.ngOnInit();
  }
}
