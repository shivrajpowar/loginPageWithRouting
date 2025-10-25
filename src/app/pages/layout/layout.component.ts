import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterLink,RouterOutlet,CommonModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent implements OnInit{


  isDashboard=false;

 userName:string='';

  constructor(private _route:Router){}

ngOnInit(){
  // this concept is used to hide navbar and dashboard like login page, registerpage
  this._route.events.subscribe((event)=>{
    if(event instanceof NavigationEnd){
      this.isDashboard=event.url.startsWith('/dashboard')
    }
  })

}
 /// button click the go to the dashboard commponent
  // goToDashboard(){
  //   this._route.navigate(['/dashboard'])
  // }

 //particuler 'name' through the dynamic routing to access
 goToGreeting(){
  if(this.userName){
    this._route.navigate(['/greetings',this.userName]);
  }
  else{
    alert("pls enter your Name to navigate greeting page")
  }
 }

 /// logout out button
 onLogout()
{
  sessionStorage.removeItem("user");
  this._route.navigate(['/login'])
}


}
