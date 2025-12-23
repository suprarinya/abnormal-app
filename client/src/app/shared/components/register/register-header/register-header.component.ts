import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-register-header',
  templateUrl: './register-header.component.html',
})
export class RegisterHeaderComponent {
  @Input({ required: true }) form!: FormGroup;
  @Input() sections: Array<{ code: string; name: string }> = [];
  @Input() products: Array<{ code: string; name: string }> = [];
}
