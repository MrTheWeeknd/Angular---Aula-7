import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TaskServices } from '../../services/task-services';

@Component({
  selector: 'app-task-add',
  imports: [RouterLink],
  templateUrl: './task-add.html',
  styleUrl: './task-add.css',
})
export class TaskAdd {
  private router = inject(Router);
  private taskService = inject(TaskServices);

  save(titulo: string){
    if(titulo.trim() != ""){
      this.taskService.newTask(titulo);
      this.router.navigate(["/"])
    }
  }

  voltar(){
    this.router.navigate(["/"])
  }
}
