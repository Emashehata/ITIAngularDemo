import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {matchedPasswrd} from '../../../shared/Vaildatores/matchedpassword'
import { JsonPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,JsonPipe,RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  userRegister:FormGroup;
constructor(private fb:FormBuilder){
  this.userRegister = fb.group({
    name:['',[Validators.required,Validators.pattern("[A-Za-z]{3,}")]],
    address:fb.group({
      city:[''],
      street:['']
    }),
    password:['',[Validators.required]],
    confirmedPassword:['',[Validators.required]],
    referral:[''],
    referralother:['']
  },{validators:[matchedPasswrd()]})
  // this.userRegister = new FormGroup({
  //   name:new FormControl('',[Validators.required,Validators.pattern("[A-Za-z]{3,}")])
  // })
}

get name(){
  return this.userRegister.get("name")
}
get password(){
  return this.userRegister.get("password")
}

get confirmedPassword(){
  return this.userRegister.get("confirmedPassword")
}
get referral(){
  return this.userRegister.get("referral")
}
get referralother(){
  return this.userRegister.get("referralother")
}

updateReferral(){
  if(this.referral?.value === 'other'){
    this.referralother?.setValidators([Validators.required])
  }else{
    this.referralother?.clearValidators()
  }
  this.referralother?.updateValueAndValidity({emitEvent:false})
}
}
