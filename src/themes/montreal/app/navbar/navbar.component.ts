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
import { TranslateModule } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { NavbarComponent as BaseComponent } from '../../../../app/navbar/navbar.component';
import { slideMobileNav } from '../../../../app/shared/animations/slide';
import { WidthCategory } from '../../../../app/shared/host-window.service';
import { MenuSection } from '../../../../app/shared/menu/menu-section.model';
import { APP_CONFIG } from '../../../../config/app-config.interface';
import { getDirectoryRoute } from '../local/directory-route';
import {
  BROWSE_SECTION_TEXT,
  COMMUNITY_LIST_SECTION_TEXT,
  getSectionText,
} from '../local/navbar-sections';

/**
 * Menu principal : Parcourir, Déposer, sections DSpace restantes, Répertoire, À propos.
 */
@Component({
  selector: 'ds-themed-navbar',
  styleUrls: ['./navbar.component.scss'],
  templateUrl: './navbar.component.html',
  animations: [slideMobileNav],
  imports: [
    AsyncPipe,
    NgClass,
    NgComponentOutlet,
    RouterLink,
    RouterLinkActive,
    TranslateModule,
  ],
})
export class NavbarComponent extends BaseComponent implements OnInit {
  isDropdownOpen = false;

  /** Version mobile jusqu'à 991 px, comme l'en-tête. */
  maxMobileWidth = WidthCategory.MD;

  readonly directoryRoute: string | null = getDirectoryRoute(inject(APP_CONFIG));

  /** Section « Parcourir », affichée en premier. */
  browseSections$: Observable<MenuSection[]>;

  /** Autres sections DSpace (ex. Statistiques) ; « Communautés et collections » est dans « Parcourir ». */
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
