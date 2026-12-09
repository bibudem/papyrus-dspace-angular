import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { FooterComponent as BaseComponent } from '../../../../app/footer/footer.component';

/**
 * Pied de page de l'UdeM (liens Bibliothèques, contact, Scholaris).
 */
@Component({
  selector: 'ds-themed-footer',
  styleUrls: ['./footer.component.scss'],
  templateUrl: './footer.component.html',
  imports: [
    DatePipe,
    TranslateModule,
  ],
})
export class FooterComponent extends BaseComponent {
}
