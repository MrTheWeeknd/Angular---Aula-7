import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskAdd } from '../task-add/task-add';
import { TaskServices } from '../../services/task-services';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private taskService = inject(TaskServices);

  tasks = this.taskService.tasks;
  
  excluirTarefa(index: number){
    this.taskService.excluirTarefa(index);
  }

  // editarTarefa(index: number, novoConteudo: string){
  //   this.taskService.editarTarefa(index, novoConteudo)
  // }

}
