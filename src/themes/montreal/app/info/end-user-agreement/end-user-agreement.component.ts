import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

import { EndUserAgreementComponent as BaseComponent } from '../../../../../app/info/end-user-agreement/end-user-agreement.component';
import { EndUserAgreementContentComponent } from '../../../../../app/info/end-user-agreement/end-user-agreement-content/end-user-agreement-content.component';
import { BtnDisabledDirective } from '../../../../../app/shared/btn-disabled.directive';

// Gabarit et styles du cœur.
@Component({
  selector: 'ds-themed-end-user-agreement',
  styleUrls: ['../../../../../app/info/end-user-agreement/end-user-agreement.component.scss'],
  templateUrl: '../../../../../app/info/end-user-agreement/end-user-agreement.component.html',
  imports: [
    BtnDisabledDirective,
    EndUserAgreementContentComponent,
    FormsModule,
    TranslateModule,
  ],
})
export class EndUserAgreementComponent extends BaseComponent {
}
