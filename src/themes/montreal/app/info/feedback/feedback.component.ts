import { Component } from '@angular/core';

import { FeedbackComponent as BaseComponent } from '../../../../../app/info/feedback/feedback.component';
import { ThemedFeedbackFormComponent } from '../../../../../app/info/feedback/feedback-form/themed-feedback-form.component';

// Gabarit et styles du cœur ; le formulaire thémé est dans feedback-form/.
@Component({
  selector: 'ds-themed-feedback',
  styleUrls: ['../../../../../app/info/feedback/feedback.component.scss'],
  templateUrl: '../../../../../app/info/feedback/feedback.component.html',
  imports: [
    ThemedFeedbackFormComponent,
  ],
})
export class FeedbackComponent extends BaseComponent {
}
