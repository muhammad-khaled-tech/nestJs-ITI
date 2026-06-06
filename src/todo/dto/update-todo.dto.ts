import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TodoStatus } from '../interfaces/todo.interface';

export class UpdateTodoDto {
  @IsString()
  @IsOptional()
  task?: string;

  @IsEnum(TodoStatus)
  @IsOptional()
  status?: TodoStatus;
}
