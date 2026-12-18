import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { AuthService } from './auth-service';

@Component({
  imports: [RouterOutlet, CommonModule, Navbar],
  selector: 'app-root',
  // styleUrl: './app.css',
  styles:`
  h2{
    color: red;
  }
  `,
  template: `
  <!-- Legacy Angular -->
  <!-- <div *ngIf="isLoggedIn">Welcoem to Dashboard</div> -->
<app-navbar/>

  @if (isLoggedIn) {
    <div>Welcome to Dashboard</div>
  }
  @else {
    <div>Login required</div>
  }

  <button (click)="authService.login()">Login</button>

  <!-- *ngFor -->
<h2>Products List</h2>
  @for (product of products; track $index) {
    <p>{{product}}</p>
  }
  

  <h2>Hello {{name}}</h2>
  <h3>Count {{count()}}</h3>
  <button (click)="increment()">Increment</button>
  <button (click)="reset()">Reset</button>
  `,
})
export class App {
  protected readonly title = signal('my-first-app');
  protected name:string = "Phanith";

  isLoggedIn:boolean = true;

  count = signal<number>(0);

    private authService = inject(AuthService)


  increment(){
    this.count.update((value)=> value + 1);
  }

  reset(){
    this.count.set(0);
  }

  products:any[] = [
    'MacBook',
    "Windows",
    "IPhone"
  ];

  


  
}
