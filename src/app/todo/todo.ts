import { Component, inject } from '@angular/core';
import { ApiTaskService } from '../api-task.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-todo',
  styleUrl: './todo.css',
  templateUrl: './todo.html',
})
export class Todo {
    private taskService = inject(ApiTaskService);
  

  // convert observable to Sigal 

  todos = toSignal(this.taskService.getTodos());
}
