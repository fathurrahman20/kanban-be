import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller({
  version: '1',
  path: '/tasks',
})
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() dto: CreateTaskDto) {
    return this.tasksService.create(dto);
  }

  @Get()
  findAll() {
    return this.tasksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    const task = this.tasksService.findOne(id);
    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return task;
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ) {
    const updatedTask = this.tasksService.update(id, updateTaskDto);

    if (updatedTask === undefined) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return updatedTask;
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    const task = this.tasksService.remove(id);
    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    return {
      success: true,
      message: 'Successfully deleted',
    };
  }
}
