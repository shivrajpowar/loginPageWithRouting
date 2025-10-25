import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/User';
import { IUserList } from '../../models/UserData';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [FormsModule, CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent  {

  http = inject(HttpClient)
   userList: IUserList[] = [];
   user:User=new User();
   _router=inject(Router);
 
   

 
goToNewUser(){
this._router.navigate(['/dashboard/setting'])
}



 

  addNewUser() {
    
  
  }

 

}
