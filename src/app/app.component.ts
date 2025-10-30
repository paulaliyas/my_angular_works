import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './services/todo.service';
import { Todo } from './models/todo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Todo App';
  todos: Todo[] = [];
  newTodoTitle = '';
  filter: 'all' | 'active' | 'completed' = 'all';
  editingTodoId: number | null = null;
  editingTodoTitle = '';

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.todoService.todos$.subscribe(todos => {
      this.todos = todos;
    });
  }

  get filteredTodos(): Todo[] {
    switch (this.filter) {
      case 'active':
        return this.todos.filter(t => !t.completed);
      case 'completed':
        return this.todos.filter(t => t.completed);
      default:
        return this.todos;
    }
  }

  get stats() {
    return this.todoService.getTodoStats();
  }

  addTodo(): void {
    if (this.newTodoTitle.trim()) {
      this.todoService.addTodo(this.newTodoTitle);
      this.newTodoTitle = '';
    }
  }

  toggleTodo(id: number): void {
    this.todoService.toggleTodo(id);
  }

  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id);
  }

  startEdit(todo: Todo): void {
    this.editingTodoId = todo.id;
    this.editingTodoTitle = todo.title;
  }

  cancelEdit(): void {
    this.editingTodoId = null;
    this.editingTodoTitle = '';
  }

  saveEdit(id: number): void {
    if (this.editingTodoTitle.trim()) {
      this.todoService.updateTodo(id, this.editingTodoTitle);
      this.cancelEdit();
    }
  }

  clearCompleted(): void {
    this.todoService.clearCompleted();
  }

  setFilter(filter: 'all' | 'active' | 'completed'): void {
    this.filter = filter;
  }
}
