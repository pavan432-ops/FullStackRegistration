
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { RegistrationService } from './services/registration';

interface Registration {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  created_at?: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit {

  totalRegistrations: number = 0;
  registrations: Registration[] = [];
  showRegistrations: boolean = false;

  isEditMode: boolean = false;
  selectedRegistrationId: number | null = null;

  constructor(
    private registrationService: RegistrationService,
    private cdr: ChangeDetectorRef
  ) {}

  registrationForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{10}$')
    ]),
    address: new FormControl('', Validators.required)
  });

  ngOnInit(): void {
    this.loadRegistrations();
  }

  // GET - Load registrations and update dashboard
  loadRegistrations(): void {
    this.registrationService.getAllRegistrations().subscribe({
      next: (data: Registration[]) => {
        this.totalRegistrations = data.length;
        this.registrations = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Unable to fetch registrations:', error);
      }
    });
  }

  // GET - Show registrations table
  onShowRegistrations(): void {
    this.showRegistrations = true;
    this.loadRegistrations();
  }

  // EDIT - Load selected record into form
  editRegistration(user: Registration): void {
    this.isEditMode = true;
    this.selectedRegistrationId = user.id;

    this.registrationForm.patchValue({
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // CANCEL EDIT
  cancelEdit(): void {
    this.isEditMode = false;
    this.selectedRegistrationId = null;
    this.registrationForm.reset();
  }

  // POST - Create / PUT - Update
  onSubmit(): void {

    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      alert('Please enter valid details.');
      return;
    }

    const userData = this.registrationForm.getRawValue();

    // PUT - Update existing registration
    if (this.isEditMode && this.selectedRegistrationId !== null) {

      this.registrationService
        .updateRegistration(this.selectedRegistrationId, userData)
        .subscribe({
          next: (response) => {
            console.log('Registration Updated:', response);
            alert('Registration updated successfully!');
            this.cancelEdit();
            this.loadRegistrations();
          },
          error: (error) => {
            console.error('Update Failed:', error);
            alert('Unable to update registration.');
          }
        });

    } else {

      // POST - Create new registration
      this.registrationService.registerUser(userData).subscribe({
        next: (response) => {
          console.log('Registration Successful:', response);
          alert('Registration saved successfully!');
          this.registrationForm.reset();
          this.loadRegistrations();
        },
        error: (error) => {
          console.error('Registration Failed:', error);
          alert('Unable to save registration.');
        }
      });

    }
  }

  // DELETE - Remove registration
  deleteRegistration(id: number): void {

    const confirmed = window.confirm(
      'Are you sure you want to delete this registration?'
    );

    if (!confirmed) {
      return;
    }

    this.registrationService.deleteRegistration(id).subscribe({
      next: (response) => {
        console.log('Registration Deleted:', response);
        alert('Registration deleted successfully!');

        if (this.selectedRegistrationId === id) {
          this.cancelEdit();
        }

        this.loadRegistrations();
      },
      error: (error) => {
        console.error('Delete Failed:', error);
        alert('Unable to delete registration.');
      }
    });

  }

}
