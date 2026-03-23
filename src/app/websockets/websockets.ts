import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { NotificationService } from '../../notification.service';

@Component({
  selector: 'app-websockets',
  imports: [AsyncPipe],
  templateUrl: './websockets.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class WebsocketsComponent implements OnInit {
  private readonly notificationService = inject(NotificationService);

  readonly messages = this.notificationService.messages;

  ngOnInit() {
    this.notificationService.startConnection();
  }
}
