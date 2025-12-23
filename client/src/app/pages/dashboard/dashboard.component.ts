import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api/api.service';
import { RegisterDoc } from '../../core/models/register.model';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private api = inject(ApiService);

  items = signal<RegisterDoc[]>([]);
  loading = signal(false);

  ngOnInit() {
    this.reload();
  }

  reload() {
    this.loading.set(true);
    this.api.listRegisters().subscribe({
      next: (rows) => this.items.set(rows),
      complete: () => this.loading.set(false),
      error: () => this.loading.set(false),
    });
  }

  countToday() {
    const today = new Date().toISOString().slice(0,10);
    return this.items().filter(x => x.date === today).length;
  }
}
