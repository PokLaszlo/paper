import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  builder = inject(FormBuilder)
  router = inject(Router)
  pattern = '^(?=.*[A-Z])(?=.*[a-z])(?=.*\\d)[A-Za-z\\d]{8,}$';
  showpassword=false;showpassword_confirm=false;
  registerForm = this.builder.group({
    username: ["", [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(16)
    ]],
    email: ["", [
      Validators.required,
      Validators.email
    ]],
    password: ["", [Validators.required, Validators.pattern(this.pattern)]],
    password_confirmed: ["", []],
  })

  register(){
    console.log("Regisztrálás...")
    console.log(this.registerForm.value)
    let data = this.registerForm.value;
    if(data.password===data.password_confirmed){
      alert("Regisztrálva");
      this.router.navigate(["/login"]);
    }else{
      alert("A jelszavak nem egyeznek")
    }
  }

}
