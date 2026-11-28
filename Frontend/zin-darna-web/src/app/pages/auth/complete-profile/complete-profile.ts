
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProfileService, type AccountType } from '../../../services/profile.service';

@Component({
  selector: 'app-complete-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './complete-profile.html',
  styleUrl: './complete-profile.scss'
})
export class CompleteProfile {

  private route = inject(ActivatedRoute);
  private profileService = inject(ProfileService);

  accountType: AccountType =
    this.route.snapshot.queryParamMap.get('role') === 'SUPPLIER'
      ? 'SUPPLIER'
      : 'CLIENT';

  loading = false;
  successMessage = '';
  errorMessage = '';

  profile = {
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    companyName: '',
    businessId: '',
    businessAddress: ''
  };

  async submitProfile(): Promise<void> {
    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    try {
      await this.profileService.createMyProfile({
        ...this.profile,
        accountType: this.accountType
      });

      this.successMessage = 'Your profile has been created successfully!';

    } catch (error: any) {
      console.error('Profile creation error:', error);

      this.errorMessage =
        error?.error?.message ||
        'Unable to create your profile. Please try again.';

    } finally {
      this.loading = false;
    }
  }
}
