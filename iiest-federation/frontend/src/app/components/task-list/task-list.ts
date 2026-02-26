import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { TaskService } from '../../services/task';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent implements OnInit {
  tasks: any[] = [];
  errorMessage = '';

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        // Backend's PriorityQueue ensures logic sorting already, 
        // we just consume the list!
        this.tasks = data;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load tasks. Please try again.';
        if (err.status === 401 || err.status === 403) {
          this.authService.logout();
        }
      }
    });
  }

  deleteTask(id: string): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.loadTasks(); // refresh list
        },
        error: (err) => {
          this.errorMessage = 'Failed to delete task.';
        }
      });
    }
  }

  editTask(id: string): void {
    this.router.navigate(['/tasks/edit', id]);
  }

  logout(): void {
    this.authService.logout();
  }
}
