import { CommonModule } from '@angular/common';
import { Component, computed, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [RouterOutlet,FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl:"./app.html",
})
export class App {
  newTask:string = "";
  tasks = signal([
    {id:1,title:"Deploy website",isDone:false},
    {id:2,title:"Drink Coffee",isDone:true},
  ]);

  remainTasks = computed(()=> this.tasks().filter((task)=> !task.isDone).length);


  addTask(){
    if(this.newTask != ""){
     this.tasks.update((tasks)=>  [...tasks,{id:Date.now(),title:this.newTask,isDone:false}]);
     this.newTask = "";
    }

    
  }

  toggleTask(id:number){
    this.tasks.update((tasks)=> tasks.map((task)=> task.id == id ? {...task,isDone: !task.isDone}: task));

    console.log(this.tasks());
  }

  remove(id:number){
  this.tasks.update((tasks)=> {
    return tasks.filter((tk)=> tk.id != id);
  });
  }
  
}
