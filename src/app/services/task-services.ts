import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TaskServices {
  private taskSignal = signal<string[]>(['Tarefa 1', 'Tarefa 2', 'Tarefa 3']);

  readonly tasks = this.taskSignal.asReadonly();

  newTask(novaTarefa: string){
    this.taskSignal.update(tasks => [...tasks, novaTarefa]);
  }

  excluirTarefa(index: number){
    this.taskSignal.update(tasks => {
      return tasks.filter((task, i) => i !== index);
    });
  }

  // editarTarefa(index: number, novoConteudo: string){
  //   this.taskSignal.update(tasks => [tasks[index], novoConteudo])
  // }

}
