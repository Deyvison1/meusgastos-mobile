import { BaseDTO } from './base/base.dto';
import { PaymentDTO } from './payment.dto';

export interface DebtDTO extends BaseDTO {
  name: string;
  price: number;
  description: string;
  payments: PaymentDTO[];
}

export interface DebtFilterDTO {
  name: string;
  price: number;
}
