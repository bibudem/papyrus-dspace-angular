import {
  AsyncPipe,
  NgComponentOutlet,
} from '@angular/common';
import { Component } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { ExpandableNavbarSectionComponent as BaseComponent } from '../../../../../app/navbar/expandable-navbar-section/expandable-navbar-section.component';
import { slide } from '../../../../../app/shared/animations/slide';
import { HoverOutsideDirective } from '../../../../../app/shared/utils/hover-outside.directive';
import {
  BROWSE_SECTION_TEXT,
  COMMUNITY_LIST_SECTION_TEXT,
  getSectionText,
} from '../navbar-sections';

/**
 * Expandable navbar section where the "Browse" menu starts with the "Communities & Collections" link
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
export class ExpandableNavbarSectionComponent extends BaseComponent {

  readonly communityListText = COMMUNITY_LIST_SECTION_TEXT;

  get isBrowseSection(): boolean {
    return getSectionText(this.section) === BROWSE_SECTION_TEXT;
  }
}
