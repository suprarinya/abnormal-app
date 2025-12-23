import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-cell-editor',
  templateUrl: './cell-editor.component.html',
})
export class CellEditorComponent {
  @Input({ required: true }) colForm!: FormGroup;
  @Input() processName = '';
  @Input() columnLabel = '';

  @Output() close = new EventEmitter<void>();

  // helper for abnormalType checkbox list
  toggleType(type: 'Safety'|'Quality'|'Other', checked: boolean) {
    const current = (this.colForm.get('abnormalType')?.value as string[]) || [];
    const next = checked ? Array.from(new Set([...current, type])) : current.filter(x => x !== type);
    this.colForm.get('abnormalType')?.setValue(next);
  }

  hasType(type: string) {
    const current = (this.colForm.get('abnormalType')?.value as string[]) || [];
    return current.includes(type);
  }
}
