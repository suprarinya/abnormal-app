import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { COLUMN_KEYS, COLUMN_LABEL } from '../register.config';
import { ColumnKey } from '../../../../core/models/register.model';
import { CellEditorComponent } from '../cell-editor/cell-editor.component';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CellEditorComponent],
  selector: 'app-process-grid',
  templateUrl: './process-grid.component.html',
})
export class ProcessGridComponent {
  @Input({ required: true }) processesForm!: FormArray<FormGroup>;

  keys = COLUMN_KEYS;
  label = COLUMN_LABEL;

  // which cell is being edited
  editing = signal<{ rowIndex: number; key: ColumnKey } | null>(null);

  rowGroup(i: number) {
    return this.processesForm.at(i);
  }

  colGroup(i: number, key: ColumnKey): FormGroup {
    return (this.rowGroup(i).get('columns') as FormGroup).get(key) as FormGroup;
  }

  openCell(i: number, key: ColumnKey) {
    this.editing.set({ rowIndex: i, key });
  }

  closeEditor() {
    this.editing.set(null);
  }

  badgeClass(status: string) {
    if (status === 'ABNORMAL') return 'text-bg-danger';
    if (status === 'NORMAL') return 'text-bg-success';
    return 'text-bg-secondary';
  }
}
