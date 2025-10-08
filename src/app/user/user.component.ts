import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SignupService } from '../signup/signup.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {

  userForm!: FormGroup;
  registrationSuccess = false;
  userId!: number;
  errorMessage = '';

  constructor(private fb: FormBuilder, private signupService: SignupService) { }

  ngOnInit(): void {
    
this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      password: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(10)]],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      city: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      state: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      
      country: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]]
    });
  }

registerUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.signupService.register('users', this.userForm.value).subscribe({
      next: (response) => {
        this.userId = response.id;
        this.registrationSuccess = true;
      },


 error: (err) => {
        console.error('Registration failed:', err);
        this.errorMessage = 'Registration failed. Please try again.';
      }
    });

  }

}
