import { inject, Injectable } from '@angular/core';
import { CanActivate } from '@angular/router';
import { KeycloakService } from '../services/keycloak.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  private kc = inject(KeycloakService);

  async canActivate(): Promise<boolean> {

    if (this.kc.isAuthenticated()) {
      return true;
    }

    await this.kc.login();
    return false;
  }
}