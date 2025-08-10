import { Controller, Post, Body, Get, Param, Put, Delete, UsePipes, ValidationPipe, HttpException, HttpStatus } from '@nestjs/common';
import { TaskDTO } from './dto/task.dto';
import { TaskService } from './task.service';
import { UpdateTask } from './dto/update-task.dto';

@Controller('api/v1/task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  @UsePipes(new ValidationPipe())
  create(@Body() taskDTO: TaskDTO) {
    return new Promise((resolve, reject) => {
      setTimeout(() => reject('Something was wrong!'), 15000);
    })
    //return this.taskService.create(taskDTO);
  }

  @Get()
  findAll(){
    return this.taskService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string ){
    return this.taskService.findOne(id);
  }

  @Put(':id')
  updateTask(@Param('id') id: string, @Body() updTask: UpdateTask){
    return this.taskService.updateTask(id, updTask);
  }

  @Delete(':id')
  deleteTask(@Param('id') id: string){
    return this.taskService.deleteTask(id);
  }
}
