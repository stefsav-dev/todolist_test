import { Controller, Get, Post, Patch, Body, Param, Query, ParseIntPipe, Headers, UnauthorizedException } from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto, UpdateTodoDto, TodoQueryDto } from '../todo/todo.dto';

@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Get()
  async findAll(@Query() query: TodoQueryDto) {
    return this.todoService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.findOne(id);
  }

  @Post()
  async create(@Body() createTodoDto: CreateTodoDto) {
    return this.todoService.create(createTodoDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTodoDto: UpdateTodoDto,
    @Headers('x-user-id') userId: string,
  ) {
    if (userId !== 'valid-user-123') {
      throw new UnauthorizedException('Invalid user ID');
    }
    return this.todoService.update(id, updateTodoDto);
  }
}