import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
@Service()
export class ApiTaskService {
    private http = inject(HttpClient);

    getTodos(){
      return  this.http.get<Todo[]>("https://jsonplaceholder.typicode.com/todos");
    }

      getTodosById(id:string){
      return  this.http.get<Todo>("https://jsonplaceholder.typicode.com/todos/"+id);
    }
}
