import { Component, inject } from '@angular/core';
import { Authadminservice } from '../../shared/services/authadminservice';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-users',
  imports: [JsonPipe],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {

  readonly aas = inject(Authadminservice)

  loadUsers(){
    this.aas.loadUsers();
  }
}
