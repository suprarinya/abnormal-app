import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api/api.service';
import { RegisterDoc } from '../../core/models/register.model';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-history',
  templateUrl: './history.component.html'
})
export class HistoryComponent {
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
      error: () => this.loading.set(false),
      complete: () => this.loading.set(false),
    });
  }

  del(id: string) {
    this.api.deleteRegister(id).subscribe(() => this.reload());
  }

  clearAll() {
    this.api.clearRegisters().subscribe(() => this.reload());
  }
}
