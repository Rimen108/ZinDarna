import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KeycloakService } from '../keycloak.service';

@Component({
  selector: 'app-choose-role',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './choose-role.html',
  styleUrl: './choose-role.scss',
})
export class ChooseRole {

  readonly keycloakService = inject(KeycloakService);

 selectRole(role: 'CLIENT' | 'SUPPLIER'): void {
  this.keycloakService.register(role);
}
}
