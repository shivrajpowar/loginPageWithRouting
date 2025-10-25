import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-greetings',
  imports: [],
  templateUrl: './greetings.component.html',
  styleUrl: './greetings.component.css'
})
export class GreetingsComponent implements OnInit{

  user:string='';

  constructor(private _router:ActivatedRoute){

  }
   ngOnInit(): void {
     this.user=this._router.snapshot.paramMap.get('name')!;
   }

}
