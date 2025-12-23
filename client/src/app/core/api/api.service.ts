import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RegisterDoc, ProcessRow } from '../models/register.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = 'http://localhost:3000/api';

  sections() {
    return this.http.get<Array<{ code: string; name: string }>>(`${this.base}/sections`);
  }

  products(section: string) {
    return this.http.get<Array<{ code: string; name: string }>>(
      `${this.base}/products`,
      { params: { section } }
    );
  }

  processTemplates(product: string) {
    return this.http.get<ProcessRow[]>(
      `${this.base}/process-templates`,
      { params: { product } }
    );
  }

  listRegisters() {
    return this.http.get<RegisterDoc[]>(`${this.base}/registers`);
  }

  createRegister(payload: {
    date: string;
    section: string;
    product: string;
    processes: ProcessRow[];
    registerNo?: string;
  }) {
    return this.http.post<{ ok: boolean; data: RegisterDoc }>(`${this.base}/registers`, payload);
  }

  deleteRegister(id: string) {
    return this.http.delete<{ ok: boolean }>(`${this.base}/registers/${id}`);
  }

  clearRegisters() {
    return this.http.delete<{ ok: boolean }>(`${this.base}/registers`);
  }
}
