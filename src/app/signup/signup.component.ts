import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SignupService } from './signup.service';
import { ActivatedRoute } from '@angular/router';



@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  
  role: string = ''; // 'coach' or 'user'
  signUpTitle: string = '';
  signUpImg: string = '';
  formDisplay = true;
  errorMessage = '';
  registrationSuccess = false;
  coachregisterForm: FormGroup ;
  userregisterForm: FormGroup ;
  coachId: number ;
  userId: number ;


  constructor(private fb: FormBuilder, private signupService: SignupService, private route: ActivatedRoute) { }

  ngOnInit() {
   
  const routeRole = this.route.snapshot.paramMap.get('role');
   console.log('Role:', routeRole);
  
  if (routeRole === 'coach') {
    this.role = 'coach';
    this.signUpTitle = 'Life Coach Profile';
     this.initCoachForm();
  } else if (routeRole === 'users') {
    this.role = 'user';
    this.signUpTitle = 'User Profile';
      this.initUserForm();
  }
  else{
     console.error('Invalid role in route:', routeRole);
  }

 //this.initCoachForm();
   // this.initUserForm();
 
  }
  
  initCoachForm() {
    this.coachregisterForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      password: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(10)]],
      dateOfBirth: ['', [Validators.required, this.ageValidator(20, 100)]],
      gender: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      specialty: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(50)]]
    });
  }

  initUserForm() {
    this.userregisterForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      password: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(10)]],
      dateOfBirth: ['', [Validators.required, this.ageValidator(20, 100)]],
      gender: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      city: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      state: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      country: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]]
    });
  }

  ageValidator(minAge: number, maxAge: number) {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const birthDate = new Date(control.value);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      return age >= minAge && age <= maxAge ? null : { ageInvalid: true };
    };
  }

  coachregister() {
    if (this.coachregisterForm.invalid) {
       console.log('Register button clicked');
      // this.coachregisterForm.markAllAsTouched();
       //return;
    //}
    console.log('Form is valid, sending request...');
      this.signupService.register('coach', this.coachregisterForm.value).subscribe({
       // next: (response: { id: number; }) => {
        next: (response) => {
          this.coachId = response.id;
          this.registrationSuccess = true;
          this.role = 'coach';
        },
        error: (err) =>{
           console.error('Registration failed:', err);
         this.errorMessage = 'Registration failed. Please try again.';
        }
      });
    }
  }

  userregister() {
    if (this.userregisterForm.valid) {
         
      this.signupService.register('user', this.userregisterForm.value).subscribe({
        next: (response: { id: number; }) => {
          this.userId = response.id;
          this.registrationSuccess = true;
          this.role = 'user';
        },
        error: (err) =>{
          console.error('Registration failed:', err);
           this.errorMessage = 'Registration failed. Please try again.';
        }
      });
    }
  }
}




function ageCalculator(fc: FormControl) {

}
function userregister() {
  throw new Error('Function not implemented.');
}

