
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  formbuilder = inject(FormBuilder)
  loginForm = this.formbuilder.group({
    username: ["",[
      Validators.required,
    ]],
    password: ["",[,
      Validators.required,
      Validators.minLength(5),
    ]]
  })
  login(){
    console.log("Belépés...")
  }
}
