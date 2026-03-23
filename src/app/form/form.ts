import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NotificationService } from '../../notification.service';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormComponent {
  private readonly notificationService = inject(NotificationService);

  readonly messageControl = new FormControl('', { nonNullable: true });

  constructor() {
    this.notificationService.startConnection();
  }

  onSubmit(event: SubmitEvent) {
    event.preventDefault();
    this.sendMessage();
  }

  sendMessage() {
    
    const message = this.messageControl.value.trim();

    if (!message) {
      return;
    }

    this.notificationService.sendMessage(message);
    this.messageControl.setValue('');
  }
}
