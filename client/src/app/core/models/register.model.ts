export type Status = 'NORMAL' | 'ABNORMAL' | '-';
export type AbnormalType = 'Safety' | 'Quality' | 'Other';

export type ColumnKey = 'man' | 'material' | 'machine' | 'method' | 'jigTool' | 'other';

export interface ProcessColumn {
  status: Status;
  subProcessName?: string;
  machineNo?: string;
  abnormalType?: AbnormalType[];
  abnormalPoint?: string;
  progressResult?: string;
  picSection?: string;
}

export interface ProcessRow {
  processName: string;
  columns: Record<ColumnKey, ProcessColumn>;
}

export interface RegisterDoc {
  id: string;
  date: string;
  section: string;
  product: string;
  registerNo: string;
  processes: ProcessRow[];
  createdAt: string;
  updatedAt: string;
}
