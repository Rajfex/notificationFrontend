import { Component, inject } from '@angular/core';
import { NotificationSSEService } from '../../notificationSSE.service';

@Component({
  selector: 'app-sse',
  imports: [],
  templateUrl: './sse.html',
})
export class SSE {
  private readonly notificationService = inject(NotificationSSEService);

  readonly messages = this.notificationService.messages;

  ngOnInit() {
    this.notificationService.startConnection();
  }
}
