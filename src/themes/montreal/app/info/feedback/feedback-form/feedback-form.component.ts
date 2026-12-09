import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

import { FeedbackFormComponent as BaseComponent } from '../../../../../../app/info/feedback/feedback-form/feedback-form.component';
import { BtnDisabledDirective } from '../../../../../../app/shared/btn-disabled.directive';
import { ErrorComponent } from '../../../../../../app/shared/error/error.component';

/**
 * Formulaire de rétroaction : textes Papyrus et image de la Bibliothèque.
 */
@Component({
  selector: 'ds-themed-feedback-form',
  templateUrl: './feedback-form.component.html',
  styleUrls: ['./feedback-form.component.scss'],
  imports: [
    BtnDisabledDirective,
    ErrorComponent,
    FormsModule,
    NgIf,
    ReactiveFormsModule,
    TranslateModule,
  ],
})
export class FeedbackFormComponent extends BaseComponent {
}
