import {
  AsyncPipe,
  NgComponentOutlet,
} from '@angular/common';
import {
  Component,
  OnInit,
} from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { first } from 'rxjs/operators';

import { ExpandableNavbarSectionComponent as BaseComponent } from '../../../../../app/navbar/expandable-navbar-section/expandable-navbar-section.component';
import { slide } from '../../../../../app/shared/animations/slide';
import { WidthCategory } from '../../../../../app/shared/host-window.service';
import { HoverOutsideDirective } from '../../../../../app/shared/utils/hover-outside.directive';
import {
  BROWSE_SECTION_TEXT,
  COMMUNITY_LIST_SECTION_TEXT,
  getSectionText,
} from '../../local/navbar-sections';

/**
 * Section dépliable du menu : « Parcourir » commence par le lien « Communautés et collections ».
 */
@Component({
  selector: 'ds-themed-expandable-navbar-section',
  templateUrl: './expandable-navbar-section.component.html',
  styleUrls: ['../../../../../app/navbar/expandable-navbar-section/expandable-navbar-section.component.scss'],
  animations: [slide],
  imports: [
    AsyncPipe,
    HoverOutsideDirective,
    NgComponentOutlet,
    RouterLink,
    RouterLinkActive,
    TranslateModule,
  ],
})
export class ExpandableNavbarSectionComponent extends BaseComponent implements OnInit {

  readonly communityListText = COMMUNITY_LIST_SECTION_TEXT;

  ngOnInit(): void {
    // Ouverture au toucher plutôt qu'au survol jusqu'à 991 px, comme le menu
    this.isMobile$ = this.windowService.isUpTo(WidthCategory.MD);
    super.ngOnInit();
  }

  /** Sur mobile, le sous-menu reste ouvert jusqu'au prochain toucher, comme « Déposer ». */
  onHoverOutside(event: Event): void {
    this.isMobile$.pipe(first()).subscribe((isMobile) => {
      if (!isMobile) {
        this.deactivateSection(event, false);
      }
    });
  }

  get isBrowseSection(): boolean {
    return getSectionText(this.section) === BROWSE_SECTION_TEXT;
  }
}
