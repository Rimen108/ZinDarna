
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { KeycloakService } from '../pages/auth/keycloak.service';

export type AccountType = 'CLIENT' | 'SUPPLIER';

export interface Profile {
  id?: string;
  keycloakUserId?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  photo?: string;
  address?: string;
  accountType: AccountType;
  supplierStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
  companyName?: string;
  businessId?: string;
  businessAddress?: string;
  rejectionReason?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private http = inject(HttpClient);
  private keycloakService = inject(KeycloakService);

  private apiUrl =
    'http://localhost:8888/auth-profile-service/api/profiles';

  private async getAuthHeaders(): Promise<HttpHeaders> {
    const token = await this.keycloakService.getValidToken();

    if (!token) {
      throw new Error('Utilisateur non authentifié.');
    }

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // Récupérer le profil de l'utilisateur connecté
  async getMyProfile(): Promise<Profile> {
    const headers = await this.getAuthHeaders();

    return firstValueFrom(
      this.http.get<Profile>(`${this.apiUrl}/me`, { headers })
    );
  }

  // Créer le profil dans MongoDB
  async createMyProfile(profile: Partial<Profile>): Promise<Profile> {
    const headers = await this.getAuthHeaders();

    return firstValueFrom(
      this.http.post<Profile>(`${this.apiUrl}/me`, profile, { headers })
    );
  }

  // Modifier le profil
  async updateMyProfile(profile: Partial<Profile>): Promise<Profile> {
    const headers = await this.getAuthHeaders();

    return firstValueFrom(
      this.http.put<Profile>(`${this.apiUrl}/me`, profile, { headers })
    );
  }
}
