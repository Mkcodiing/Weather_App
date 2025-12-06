import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// ✅ Bootstrap standalone app
bootstrapApplication(App, {
  ...appConfig,
  providers: [
    provideHttpClient(),
    importProvidersFrom(FormsModule, CommonModule)
  ]
}).catch(err => console.error(err));
