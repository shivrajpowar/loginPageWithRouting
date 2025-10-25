import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { routes } from './app.routes';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit  {
  title = 'Routing';
  isLogingPage:boolean=false;
  rout = inject(Router)

ngOnInit(){
this.rout.events.subscribe((event)=>{
  if(event instanceof NavigationEnd){
    const hiddenpage=['/home','/about','/dashboard','/login'];
    this.isLogingPage=hiddenpage.some(evnt=> event.url.startsWith(evnt))
  }
})
  
}
 

}
