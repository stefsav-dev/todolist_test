import { IsString, IsNotEmpty, IsOptional, IsEnum, MinLength } from 'class-validator';
import { TodoStatus } from '../todo/todo.entity';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  title: string;
}

export class UpdateTodoDto {
  @IsEnum(TodoStatus)
  status: TodoStatus;

  @IsString()
  @IsOptional()
  problem_desc?: string;
}

export class TodoQueryDto {
  @IsString()
  @IsOptional()
  search?: string;
}