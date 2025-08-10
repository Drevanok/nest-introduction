import { Injectable } from '@nestjs/common';
import { TaskDTO } from './dto/task.dto';
import { ITask } from './task.interface';
import { v4 as uuidv4 } from 'uuid';
import { UpdateTask } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  task: ITask[] = [];
  async create(taskDTO: TaskDTO): Promise<{ msg: ITask }> {
    const task = {
      id: uuidv4(),
      ...taskDTO,
    };
    this.task.push(task);
    return { msg: task };
  }

  async findAll(): Promise<{ tasks: ITask[]}> {
    return { tasks: this.task };
  }

  async findOne(id: string): Promise<{ task: ITask}> {
    const task = this.task.find((task) => task.id === id);

    if (!task) {
      throw new Error(`Task with id ${id} not found`);
    }

    return {task};
  }

  async updateTask(id: string, updTask: UpdateTask): Promise<{task: ITask[]}>{

    const {description, isDone} = updTask;

    const task = this.task.find((task) => task.id === id);
    
    if(!task){
      throw new Error(`Task with id ${id} not found`);
    }

    if(description !== undefined){
      task.description = description;
    }

    if(isDone !== undefined){
      task.isDone = isDone;
    }

    return { task: this.task}
  }

  async deleteTask(id: string): Promise<{task: ITask[]}>{

    const indexTask = this.task.findIndex((task) => task.id === id);

    if(indexTask === -1){
      throw new Error(`Task with id ${id} not found`)
    }

    this.task.splice(indexTask, 1);  

    return {task: this.task};

  }
}
