export const TASK_STATUSES = [
  'TODO',
  'ON_PROGRESS',
  'DONE',
  'ARCHIVED',
  'INVALID',
] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];

export class Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  userId: number;
  createdAt: number; // unix timestamp in ms
  updatedAt: number; // unix timestamp in ms
  isDeleted: boolean;

  constructor(id: number, title: string, description: string) {
    const timestamp = Date.now();
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = 'TODO';
    this.isDeleted = false;
    this.userId = 2;
    this.createdAt = timestamp;
    this.updatedAt = timestamp;
  }
}
