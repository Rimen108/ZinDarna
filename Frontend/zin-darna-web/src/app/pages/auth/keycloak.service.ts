
import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({
  providedIn: 'root'
})
export class KeycloakService {

  private keycloak = new Keycloak({
    url: 'http://localhost:8180',
    realm: 'zin-darna',
    clientId: 'zin-darna-web'
  });

  async init(): Promise<boolean> {
    return this.keycloak.init({
      onLoad: 'check-sso',
      pkceMethod: 'S256',
      checkLoginIframe: false
    });
  }

  // Connexion
  login(): void {
    this.keycloak.login({
      redirectUri: window.location.origin,
      prompt: 'login'
    });
  }

  // Inscription
  register(role: 'CLIENT' | 'SUPPLIER'): void {
  this.keycloak.register({
    redirectUri:
      `${window.location.origin}/complete-profile?role=${role}`
  });
}

  // Déconnexion
  logout(): void {
    this.keycloak.logout({
      redirectUri: window.location.origin
    });
  }

  // Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return !!this.keycloak.authenticated;
  }

  // Récupérer le nom d'utilisateur
  getUsername(): string | undefined {
    return this.keycloak.tokenParsed?.['preferred_username'];
  }

  // Récupérer le token
  getToken(): string | undefined {
    return this.keycloak.token;
  }

  // Récupérer un token valide
  async getValidToken(): Promise<string | undefined> {
    if (this.keycloak.authenticated) {
      await this.keycloak.updateToken(30);
      return this.keycloak.token;
    }

    return undefined;
  }
}
