import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiTaskService } from './api-task.service';
import { toSignal } from '@angular/core/rxjs-interop';
@Component({
  imports: [RouterOutlet,FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl:"./app.html",
})
export class App {

  
}
