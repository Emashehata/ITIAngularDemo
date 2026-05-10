import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function matchedPasswrd():ValidatorFn{
  return (control:AbstractControl):ValidationErrors|null=>{
    let password = control.get("password")
    let confirmedPassword = control.get("confirmedPassword")

    if(!password || !confirmedPassword || !password.value || !confirmedPassword.value){
      return null
    }

    let valErr = {"unMatchedPass":{"password":password.value,"confirmedPassword":confirmedPassword.value}}
    return (password.value === confirmedPassword.value)? null :valErr
  }
}
