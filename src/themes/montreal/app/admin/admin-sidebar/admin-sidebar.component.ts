import {
  AsyncPipe,
  NgClass,
  NgComponentOutlet,
  NgFor,
  NgIf,
} from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { AdminSidebarComponent as BaseComponent } from '../../../../../app/admin/admin-sidebar/admin-sidebar.component';

/**
 * Barre latérale d'administration : logo de la Bibliothèque, styles du cœur.
 */
@Component({
  selector: 'ds-themed-admin-sidebar',
  templateUrl: './admin-sidebar.component.html',
  styleUrls: ['../../../../../app/admin/admin-sidebar/admin-sidebar.component.scss'],
  imports: [
    AsyncPipe,
    NgClass,
    NgComponentOutlet,
    NgFor,
    NgIf,
    TranslateModule,
  ],
})
export class AdminSidebarComponent extends BaseComponent {
}
