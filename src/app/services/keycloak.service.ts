import { Injectable } from '@angular/core';
import Keycloak, { KeycloakInstance, KeycloakInitOptions } from 'keycloak-js';
import { MyTokenParsed } from '../dtos/my-token-parsed.dto';

const KEYCLOAK_CONFIG = {
  url: 'http://localhost:8080/',
  realm: 'MY_KEYCLOAK',
  clientId: 'MEUS_GASTOS_MOBILE',
};

@Injectable({
  providedIn: 'root',
})
export class KeycloakService {
  private keycloak: KeycloakInstance | null = null;

  async init(): Promise<void> {
    if (!this.keycloak) {
      this.keycloak = new (Keycloak as any)(KEYCLOAK_CONFIG);
    }

    const initOptions: KeycloakInitOptions = {
      onLoad: 'check-sso',
      checkLoginIframe: false,
      pkceMethod: 'S256',
    } as KeycloakInitOptions;

    try {
      const authenticated = await this.keycloak!.init(initOptions as any);
      if (!authenticated) {
        return Promise.reject('Não autenticado');
      }
      return Promise.resolve();
    } catch (err) {
      return Promise.reject(err);
    }
  }

  login(redirectUri?: string) {
    if (!this.keycloak) return Promise.reject('Keycloak não inicializado');
    return this.keycloak.login({
      redirectUri: redirectUri ?? window.location.href,
    } as any);
  }

  logout(redirectUri?: string) {
    if (!this.keycloak) return Promise.reject('Keycloak não inicializado');
    return this.keycloak.logout({
      redirectUri: redirectUri ?? window.location.href,
    } as any);
  }

  getToken(): string | undefined {
    return this.keycloak?.token;
  }

  isAuthenticated(): boolean {
    return !!this.keycloak?.token;
  }

  async updateToken(minValidity: number = 60): Promise<string | undefined> {
    if (!this.keycloak) return Promise.reject('Keycloak não inicializado');
    try {
      await this.keycloak.updateToken(minValidity as any);
      return this.keycloak.token;
    } catch (err) {
      return Promise.reject('Falha ao atualizar token');
    }
  }

  getUsername(): string | undefined {
    return (this.keycloak?.tokenParsed as MyTokenParsed)?.preferred_username;
  }
}
