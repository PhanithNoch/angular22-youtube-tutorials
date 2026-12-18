import { Routes } from '@angular/router';
import { Todo } from './todo/todo';
import { TodoDetail } from './todo-detail/todo-detail';

export const routes: Routes = [
    {path:'',redirectTo:"todo",pathMatch:'full'},
    {path:'todo',component: Todo},
    {path:'todo-detail/:id',component: TodoDetail},
];
