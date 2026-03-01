import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Learn Backend',
      description: 'Belajar Nest JS dasar',
      status: 'TODO',
      userId: 1,
      isDeleted: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
  ];

  create(dto: CreateTaskDto) {
    const nextId = Math.max(...this.tasks.map((task) => task.id)) + 1;
    const task = new Task(nextId, dto.title, dto.description);
    this.tasks.push(task);
    return this.tasks;
  }

  findAll() {
    return this.tasks;
  }

  findOne(id: number) {
    return this.tasks.find((task) => task.id === id && !task.isDeleted);
  }

  update(id: number, dto: UpdateTaskDto) {
    const task = this.findOne(id);
    if (task !== undefined) {
      if (dto.status) {
        task.status = dto.status;
      }
      if (dto.title) {
        task.title = dto.title;
      }
      if (dto.description) {
        task.description = dto.description;
      }
      task.updatedAt = Date.now();
    }
    return task;
  }

  remove(id: number) {
    const task = this.findOne(id);
    if (task !== undefined) {
      task.status = 'ARCHIVED';
    }
    console.log(task);
    return task;
  }
}
