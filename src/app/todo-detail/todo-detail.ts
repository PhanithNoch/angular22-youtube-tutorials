import { Component, effect, inject, input, signal } from '@angular/core';
import { ApiTaskService, Todo } from '../api-task.service';
import { required } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-todo-detail',
  styleUrl: './todo-detail.css',
  templateUrl: './todo-detail.html',
})
export class TodoDetail {
  private todoService = inject(ApiTaskService)
  id  = input.required<string>();
  todo  = signal<Todo | null>(null);

  constructor(){
    effect(()=> {
      this.todoService.getTodosById(this.id()).subscribe((data)=>{
        this.todo.set(data);
        console.log("get to do detail:", this.todo())
      })
    })
  }

  // ngOnInit(){
  //    console.log("id :" + this.id)
  // }
}
