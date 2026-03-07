import { bootstrapApplication } from '@angular/platform-browser';
import {
  RouteReuseStrategy,
  provideRouter,
  withPreloading,
  PreloadAllModules,
  withHashLocation,
} from '@angular/router';
import {
  IonicRouteStrategy,
  provideIonicAngular,
} from '@ionic/angular/standalone';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { LOCALE_ID } from '@angular/core';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { KeycloakService } from './app/services/keycloak.service';
import { authInterceptor } from './app/interceptors/auth.interceptor';

// Registrar o locale pt-BR
registerLocaleData(localePt, 'pt-BR');

async function bootstrap() {
  const keycloakService = new KeycloakService();

  try {
    await keycloakService.init();
    console.log('Keycloak inicializado e autenticado!');
  } catch (err) {
    console.error('Erro ao inicializar Keycloak:', err);
  }

  await bootstrapApplication(AppComponent, {
    providers: [
      { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
      provideIonicAngular(),
      provideRouter(
        routes,
        withPreloading(PreloadAllModules),
        withHashLocation(),
      ),
      provideHttpClient(withInterceptors([authInterceptor])),
      { provide: KeycloakService, useValue: keycloakService },
      // Fornecer locale pt-BR
      { provide: LOCALE_ID, useValue: 'pt-BR' },
    ],
  });
}

bootstrap();
