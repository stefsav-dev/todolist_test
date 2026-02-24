import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum TodoStatus {
  CREATED = 'created',
  ON_GOING = 'on_going',
  COMPLETED = 'completed',
  PROBLEM = 'problem',
}

@Entity('todos')
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  title: string;

  @Column({
    type: 'enum',
    enum: TodoStatus,
    default: TodoStatus.CREATED,
  })
  status: TodoStatus;

  @Column({ nullable: true, type: 'text', name: 'problem_desc' })
  problem_desc: string;

  @Column({ nullable: true, type: 'text', name: 'ai_recommendation' })
  ai_recommendation: string;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}