import { Component, inject } from '@angular/core';
import { NotificationLongPollingService } from '../../notificationLongPolling.service';

@Component({
  selector: 'app-long-polling',
  imports: [],
  templateUrl: './long-polling.html',
})
export class LongPolling {
  private readonly notificationLongPollingService = inject(NotificationLongPollingService);

  readonly messages = this.notificationLongPollingService.messages;

  constructor() {
    this.notificationLongPollingService.startConnection();
  }
}
