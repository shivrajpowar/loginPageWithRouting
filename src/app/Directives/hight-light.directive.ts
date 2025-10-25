import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHightLight]'
})
export class HightLightDirective {

  constructor( private ele:ElementRef, private render:Renderer2) { }


  @HostListener('mouseenter') pnMouesEnter(){
    this.render.setStyle(this.ele.nativeElement,'color','red')
  }

}
