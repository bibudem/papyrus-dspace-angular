import {
  AsyncPipe,
  NgClass,
  NgComponentOutlet,
} from '@angular/common';
import {
  Component,
  inject,
  OnInit,
} from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ThemedUserMenuComponent } from 'src/app/shared/auth-nav-menu/user-menu/themed-user-menu.component';

import { NavbarComponent as BaseComponent } from '../../../../app/navbar/navbar.component';
import { slideMobileNav } from '../../../../app/shared/animations/slide';
import { WidthCategory } from '../../../../app/shared/host-window.service';
import { MenuSection } from '../../../../app/shared/menu/menu-section.model';
import { APP_CONFIG } from '../../../../config/app-config.interface';
import { getDirectoryRoute } from '../shared/directory-route';
import {
  BROWSE_SECTION_TEXT,
  COMMUNITY_LIST_SECTION_TEXT,
  getSectionText,
} from './navbar-sections';

/**
 * Component representing the public navbar
 */
@Component({
  selector: 'ds-themed-navbar',
  styleUrls: ['./navbar.component.scss'],
  templateUrl: './navbar.component.html',
  animations: [slideMobileNav],
  imports: [
    AsyncPipe,
    NgbDropdownModule,
    NgClass,
    NgComponentOutlet,
    RouterLink,
    RouterLinkActive,
    ThemedUserMenuComponent,
    TranslateModule,
  ],

})
export class NavbarComponent extends BaseComponent implements OnInit {
  isDropdownOpen = false;

  /** Version mobile jusqu'à 991 px, comme l'en-tête. */
  maxMobileWidth = WidthCategory.MD;

  readonly directoryRoute: string | null = getDirectoryRoute(inject(APP_CONFIG));

  /**
   * The "Browse" section, shown first in the menu
   */
  browseSections$: Observable<MenuSection[]>;

  /**
   * The other DSpace sections (e.g. Statistics). "Communities & Collections" is shown inside "Browse".
   */
  otherSections$: Observable<MenuSection[]>;

  ngOnInit(): void {
    super.ngOnInit();
    this.browseSections$ = this.sections.pipe(
      map((sections) => sections.filter((section) => getSectionText(section) === BROWSE_SECTION_TEXT)),
    );
    this.otherSections$ = this.sections.pipe(
      map((sections) => sections.filter((section) =>
        ![BROWSE_SECTION_TEXT, COMMUNITY_LIST_SECTION_TEXT].includes(getSectionText(section)))),
    );
  }

  /** Survol à la souris seulement : au toucher, le survol simulé annulerait le clic. */
  onDropdownHover(event: PointerEvent, open: boolean): void {
    if (event.pointerType === 'mouse') {
      this.isDropdownOpen = open;
    }
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }
}
