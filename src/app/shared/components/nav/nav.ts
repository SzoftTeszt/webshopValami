import { Component, effect, inject } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { NgbCollapseModule } from "@ng-bootstrap/ng-bootstrap";
import { AuthService } from '../../services/authservice';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, NgbCollapseModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  auth = inject(AuthService)
  collapsed=true
  router = inject(Router)
  user = this.auth.user

  constructor(){
    effect(()=>{
      if (!this.user()) this.router.navigateByUrl('/login')
        else this.router.navigateByUrl('/')
    })
  }

  logout(){
    this.collapsed=true
    this.auth.logout()
    // this.router.navigateByUrl('/login')
  }
}
