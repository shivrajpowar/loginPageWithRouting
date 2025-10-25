import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

loginObj:Login=new Login();

constructor(private route:Router){}



  onLogin(){
    if(this.loginObj.email==="admin123@gmail.com" && this.loginObj.password==="12345")
    {
      this.route.navigateByUrl('home')
      sessionStorage.setItem("user",this.loginObj.email)
    }
    else{
      alert("You Enter Your Wrong Password")
    }

  }

}

class Login{
    email:string;
    password:string;

    constructor(){
      this.email='';
      this.password='';
    }

  }
