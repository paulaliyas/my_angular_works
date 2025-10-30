import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [];
  private todosSubject = new BehaviorSubject<Todo[]>([]);
  public todos$: Observable<Todo[]> = this.todosSubject.asObservable();
  private nextId = 1;

  constructor() {
    this.loadTodosFromLocalStorage();
  }

  private loadTodosFromLocalStorage(): void {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      this.todos = JSON.parse(savedTodos).map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt)
      }));
      this.nextId = Math.max(...this.todos.map(t => t.id), 0) + 1;
      this.todosSubject.next(this.todos);
    }
  }

  private saveTodosToLocalStorage(): void {
    localStorage.setItem('todos', JSON.stringify(this.todos));
    this.todosSubject.next(this.todos);
  }

  addTodo(title: string): void {
    if (title.trim()) {
      const newTodo: Todo = {
        id: this.nextId++,
        title: title.trim(),
        completed: false,
        createdAt: new Date()
      };
      this.todos.push(newTodo);
      this.saveTodosToLocalStorage();
    }
  }

  toggleTodo(id: number): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.saveTodosToLocalStorage();
    }
  }

  deleteTodo(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
    this.saveTodosToLocalStorage();
  }

  updateTodo(id: number, title: string): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo && title.trim()) {
      todo.title = title.trim();
      this.saveTodosToLocalStorage();
    }
  }

  clearCompleted(): void {
    this.todos = this.todos.filter(t => !t.completed);
    this.saveTodosToLocalStorage();
  }

  getTodoStats(): { total: number; completed: number; active: number } {
    return {
      total: this.todos.length,
      completed: this.todos.filter(t => t.completed).length,
      active: this.todos.filter(t => !t.completed).length
    };
  }
}
