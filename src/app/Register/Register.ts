import { FormsModule, NgForm } from '@angular/forms';
import { Component, EventEmitter, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './Register.html',
  styleUrl: './Register.css'
})
export class Register {
  model: RegisterModel = { UserName: "", Password: "" };
  @Output('registerEvent') registerEvent: EventEmitter<RegisterModel> = new EventEmitter();

  @ViewChild('registerForm') registerForm: NgForm | null = null;

  register() {
    let data: RegisterModel = { UserName: this.model.UserName, Password: this.model.Password }
    this.registerEvent.emit(data);
  }

  registerUser() {
    console.log(this.registerForm);
  }
}