import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

  const loggData= sessionStorage.getItem('user');
  const _router=inject(Router);
  if(loggData!=null){
   return true;
  }
  else{
  _router.navigateByUrl('/login');
  return false;


  }

}