import { AsyncPipe } from '@angular/common';
import {
  Component,
  inject,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { ThemedHeaderComponent } from '../../../../app/header/themed-header.component';
import { HeaderNavbarWrapperComponent as BaseComponent } from '../../../../app/header-nav-wrapper/header-navbar-wrapper.component';
import { ThemedNavbarComponent } from '../../../../app/navbar/themed-navbar.component';
import { slideMobileNav } from '../../../../app/shared/animations/slide';
import { WidthCategory } from '../../../../app/shared/host-window.service';
import { MenuService } from '../../../../app/shared/menu/menu.service';

/**
 * En-tête et menu ; sur mobile, le menu se déplie sous l'en-tête avec un voile qui le referme.
 */
@Component({
  selector: 'ds-themed-header-navbar-wrapper',
  styleUrls: ['header-navbar-wrapper.component.scss'],
  templateUrl: 'header-navbar-wrapper.component.html',
  animations: [slideMobileNav],
  imports: [
    AsyncPipe,
    ThemedHeaderComponent,
    ThemedNavbarComponent,
    TranslateModule,
  ],
})
export class HeaderNavbarWrapperComponent extends BaseComponent {
  /** Version mobile jusqu'à 991 px, comme l'en-tête et le menu. */
  maxMobileWidth = WidthCategory.MD;

  // menuService est privé dans le composant du cœur.
  private readonly navMenuService = inject(MenuService);

  collapseMenu(): void {
    this.navMenuService.collapseMenu(this.menuID);
  }
}
