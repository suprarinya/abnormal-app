import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../core/api/api.service';
import { AbnormalType, ColumnKey, ProcessRow, RegisterDoc, Status } from '../../core/models/register.model';
import { RegisterHeaderComponent } from '../../shared/components/register/register-header/register-header.component';
import { ProcessGridComponent } from '../../shared/components/register/process-grid/process-grid.component';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RegisterHeaderComponent, ProcessGridComponent],
  selector: 'app-register',
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  sections = signal<Array<{ code: string; name: string }>>([]);
  products = signal<Array<{ code: string; name: string }>>([]);

  saving = signal(false);
  message = signal<string>('');

  // Header form
  headerForm = this.fb.group({
    date: new FormControl(new Date().toISOString().slice(0, 10), { nonNullable: true }),
    section: new FormControl('RM', { nonNullable: true }),
    product: new FormControl('RM_WHEEL', { nonNullable: true }),
  });

  // Processes form (rows)
  processesForm = this.fb.array<FormGroup>([]);

  ngOnInit() {
    this.api.sections().subscribe((x) => this.sections.set(x));
    this.loadProductsAndTemplate();
    this.headerForm.controls.section.valueChanges.subscribe(() => this.loadProductsAndTemplate());
    this.headerForm.controls.product.valueChanges.subscribe(() => this.loadTemplate());
  }

  private loadProductsAndTemplate() {
    const section = this.headerForm.controls.section.value;
    this.api.products(section).subscribe((ps) => {
      this.products.set(ps);
      const current = this.headerForm.controls.product.value;
      if (ps.length && !ps.some((p) => p.code === current)) {
        this.headerForm.controls.product.setValue(ps[0].code);
      }
      this.loadTemplate();
    });
  }

  private loadTemplate() {
    const product = this.headerForm.controls.product.value;
    this.api.processTemplates(product).subscribe((rows) => {
      this.setProcesses(rows);
    });
  }

  // Build full form rows (no duplicate DOM ids, no cloneNode)
  private setProcesses(rows: ProcessRow[]) {
    this.processesForm.clear();

    for (const r of rows) {
      this.processesForm.push(this.fb.group({
        processName: this.fb.control(r.processName, { nonNullable: true }),
        columns: this.fb.group({
          man: this.makeColumnGroup(r.columns.man),
          material: this.makeColumnGroup(r.columns.material),
          machine: this.makeColumnGroup(r.columns.machine),
          method: this.makeColumnGroup(r.columns.method),
          jigTool: this.makeColumnGroup(r.columns.jigTool),
          other: this.makeColumnGroup(r.columns.other),
        }),
      }));
    }
  }

  private makeColumnGroup(col: any) {
    return this.fb.group({
      status: this.fb.control<Status>(col?.status ?? 'NORMAL', { nonNullable: true }),
      subProcessName: this.fb.control<string>(col?.subProcessName ?? ''),
      machineNo: this.fb.control<string>(col?.machineNo ?? ''),
      abnormalType: this.fb.control<AbnormalType[]>(col?.abnormalType ?? []),
      abnormalPoint: this.fb.control<string>(col?.abnormalPoint ?? ''),
      progressResult: this.fb.control<string>(col?.progressResult ?? ''),
      picSection: this.fb.control<string>(col?.picSection ?? ''),
    });
  }

  // Convert form -> API payload shape
  private formToProcesses(): ProcessRow[] {
    return this.processesForm.controls.map((rowG) => {
      const processName = rowG.get('processName')!.value as string;
      const colsG = rowG.get('columns') as FormGroup;

      const readCol = (key: ColumnKey) => {
        const g = colsG.get(key) as FormGroup;
        return {
          status: g.get('status')!.value as Status,
          subProcessName: (g.get('subProcessName')!.value as string) || undefined,
          machineNo: (g.get('machineNo')!.value as string) || undefined,
          abnormalType: (g.get('abnormalType')!.value as AbnormalType[])?.length ? (g.get('abnormalType')!.value as AbnormalType[]) : undefined,
          abnormalPoint: (g.get('abnormalPoint')!.value as string) || undefined,
          progressResult: (g.get('progressResult')!.value as string) || undefined,
          picSection: (g.get('picSection')!.value as string) || undefined,
        };
      };

      return {
        processName,
        columns: {
          man: readCol('man'),
          material: readCol('material'),
          machine: readCol('machine'),
          method: readCol('method'),
          jigTool: readCol('jigTool'),
          other: readCol('other'),
        },
      };
    });
  }

  submit() {
    this.saving.set(true);
    this.message.set('Saving...');

    const date = this.headerForm.controls.date.value;
    const section = this.headerForm.controls.section.value;
    const product = this.headerForm.controls.product.value;

    this.api.createRegister({
      date, section, product,
      processes: this.formToProcesses(),
    }).subscribe({
      next: (res) => this.message.set(`Saved: ${res.data.registerNo}`),
      error: () => this.message.set('Save failed'),
      complete: () => this.saving.set(false),
    });
  }
}
