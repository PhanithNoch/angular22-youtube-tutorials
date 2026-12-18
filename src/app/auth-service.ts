import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
    isLoggedIn = signal(false);


    login(){
        this.isLoggedIn.set(true);
    }
}
