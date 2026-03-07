import { BaseDTO } from './base/base.dto';

export interface DebtDTO extends BaseDTO {
  name: string;
  price: number;
  description: string;
}
