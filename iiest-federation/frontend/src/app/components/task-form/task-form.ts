import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { TaskService } from '../../services/task';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskFormComponent implements OnInit {
  task = {
    title: '',
    description: '',
    dueDate: '',
    priority: 2,
    status: 'Created' as 'Created' | 'In Progress' | 'Completed'
  };
  taskId: string | null = null;
  isEditMode = false;
  errorMessage = '';

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }

    this.taskId = this.route.snapshot.paramMap.get('id');
    if (this.taskId) {
      this.isEditMode = true;
      this.taskService.getTasks().subscribe({
        next: (tasks) => {
          const foundTask = tasks.find(t => t._id === this.taskId);
          if (foundTask) {
            this.task = {
              title: foundTask.title,
              description: foundTask.description,
              dueDate: foundTask.dueDate ? new Date(foundTask.dueDate).toISOString().split('T')[0] : '',
              priority: foundTask.priorityScore || 2,
              status: foundTask.status
            };
          } else {
            this.errorMessage = 'Task not found in your list.';
          }
        },
        error: (err) => this.errorMessage = 'Failed to load task details'
      });
    }
  }

  saveTask(): void {
    if (!this.task.title) {
      this.errorMessage = 'Title is required';
      return;
    }

    const priorityMap: { [key: number]: string } = {
      1: 'Low',
      2: 'Medium',
      3: 'High'
    };

    const payload = {
      title: this.task.title,
      description: this.task.description,
      priorityLevel: priorityMap[Number(this.task.priority)] || 'Medium',
      dueDate: this.task.dueDate,
      status: this.task.status
    };

    if (this.isEditMode && this.taskId) {
      this.taskService.updateTask(this.taskId, payload).subscribe({
        next: () => this.router.navigate(['/tasks']),
        error: () => this.errorMessage = 'Failed to update task'
      });
    } else {
      this.taskService.createTask(payload).subscribe({
        next: () => this.router.navigate(['/tasks']),
        error: () => this.errorMessage = 'Failed to create task'
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}
