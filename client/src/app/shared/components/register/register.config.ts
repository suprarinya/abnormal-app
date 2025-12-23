import { ColumnKey } from '../../../core/models/register.model';

export const COLUMN_KEYS: ColumnKey[] = ['man', 'material', 'machine', 'method', 'jigTool', 'other'];

export const COLUMN_LABEL: Record<ColumnKey, string> = {
  man: 'MAN',
  material: 'MATERIAL',
  machine: 'MACHINE',
  method: 'METHOD',
  jigTool: 'JIG&TOOL',
  other: 'OTHER',
};
