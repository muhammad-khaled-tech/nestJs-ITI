import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { TodoStatus } from '../interfaces/todo.interface';

@Entity()
export class Todo {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  task!: string;

  @Column({ type: 'enum', enum: TodoStatus, default: TodoStatus.TODO })
  status!: TodoStatus;
}
