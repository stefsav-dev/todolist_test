import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Todo, TodoStatus } from './todo.entity';
import { CreateTodoDto, UpdateTodoDto, TodoQueryDto } from './todo.dto';

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(Todo)
    private todoRepository: Repository<Todo>,
  ) {}

  async findAll(query: TodoQueryDto): Promise<Todo[]> {
    const { search } = query;
    
    try {
      if (search) {
        return await this.todoRepository.find({
          where: { title: Like(`%${search}%`) },
          order: { created_at: 'DESC' },
        });
      }
      
      return await this.todoRepository.find({
        order: { created_at: 'DESC' },
      });
    } catch (error) {
      console.error('Database error:', error);
      throw error;
    }
  }

  async findOne(id: number): Promise<Todo> {
    const todo = await this.todoRepository.findOne({ where: { id } });
    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    return todo;
  }

  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    try {
      const todo = this.todoRepository.create({
        title: createTodoDto.title,
        status: TodoStatus.CREATED, 
      });
      const savedTodo = await this.todoRepository.save(todo);
      console.log('Todo created:', savedTodo); 
      return savedTodo;
    } catch (error) {
      console.error('Create error:', error);
      throw error;
    }
  }

  async update(id: number, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.findOne(id);
    
    if (updateTodoDto.problem_desc && updateTodoDto.status === TodoStatus.PROBLEM) {
      todo.ai_recommendation = this.getMockRecommendation(updateTodoDto.problem_desc);
    }
    
    Object.assign(todo, updateTodoDto);
    return await this.todoRepository.save(todo);
  }

  private getMockRecommendation(problemDesc: string): string {
    return `Saran untuk masalah "${problemDesc}": Coba debug step by step, cek dokumentasi, atau minta bantuan tim.`;
  }
}