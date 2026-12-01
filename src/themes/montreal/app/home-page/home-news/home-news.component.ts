import {
  Component,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import { HomeNewsComponent as BaseComponent } from '../../../../../app/home-page/home-news/home-news.component';
import { APP_CONFIG } from '../../../../../config/app-config.interface';
import { getDirectoryRoute } from '../../shared/directory-route';

/**
 * Component to render the news section on the home page
 */
@Component({
  selector: 'ds-themed-home-news',
  styleUrls: ['./home-news.component.scss'],
  templateUrl: './home-news.component.html',
  imports: [
    RouterLink,
    TranslateModule,
  ],
})
export class HomeNewsComponent extends BaseComponent {
  readonly directoryRoute: string | null = getDirectoryRoute(inject(APP_CONFIG));

  /** Description dépliée sur téléphone */
  expanded = false;
}
