import { Routes } from '@angular/router';
import { FormComponent } from './form/form';
import { WebsocketsComponent } from './websockets/websockets';
import { LongPolling } from './long-polling/long-polling';
import { SSE } from './sse/sse';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'form' },
	{ path: 'form', component: FormComponent },
	{ path: 'websockets', component: WebsocketsComponent },
    { path: 'long-polling', component: LongPolling },
    { path: 'sse', component: SSE },
];
