import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Authadminservice {
  
  private http = inject(HttpClient)
  private auth = inject(Auth)

  readonly users = signal<any>([])
  private readonly apiUrl="https://us-central1-userminta.cloudfunctions.net/api"
  private readonly apiUrl2="https://api-foi47cyd3a-uc.a.run.app"
  
  private async authHeaders(){
    const user = this.auth.currentUser;
    if (!user) throw new Error("Nincs bejelezkezett felhasználó!")
    const token = await user.getIdToken();
    return new HttpHeaders(
      {
        Authorization: token,
        'Content-Type':'application/json'
      }
    )
  }

  async loadUsers(){
    const headers= await this.authHeaders()
    const data = await firstValueFrom(    
    this.http.get(`${this.apiUrl}/users`, {headers})
    )
    this.users.set(data??[])
  }


}
