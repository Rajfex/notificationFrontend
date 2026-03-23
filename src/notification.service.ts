import { Injectable, signal } from '@angular/core';
import {
  HubConnection,
  HubConnectionBuilder,
  HubConnectionState,
  LogLevel
} from '@microsoft/signalr';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private hubConnection?: HubConnection;
  private isStarting = false;

  readonly messages = signal<{ text: string }[]>([]);

  async startConnection(): Promise<void> {
    if (this.hubConnection?.state === HubConnectionState.Connected || this.isStarting) {
      return;
    }

    this.isStarting = true;

    this.hubConnection = new HubConnectionBuilder()
      .withUrl('https://localhost:7006/notificationHub', {
        withCredentials: true
      })
      .withAutomaticReconnect()
      .configureLogging(LogLevel.Information)
      .build();

    this.hubConnection.on('ReceiveNotification', (message: string) => {
      this.messages.update((prev) => [...prev, { text: message }]);
    });

    this.hubConnection.onclose((err) => {
      if (err) {
        console.log(err);
      }
    });

    try {
      await this.hubConnection.start();
        console.log('Połączenie web socket rozpoczęte');
    } catch (err) {
      console.log(err);
    } finally {
      this.isStarting = false;
    }
  }

  sendMessage(message: string): void {
    if (!this.hubConnection || this.hubConnection.state !== HubConnectionState.Connected) {
      return;
    }

    void this.hubConnection.invoke('SendNotification', message).catch((err) => {
      console.log(err);
    });
  }

  closeConnection(): void {
    if (!this.hubConnection) {
      return;
    }

    void this.hubConnection.stop();
    this.hubConnection = undefined;
    this.isStarting = false;
  }
}