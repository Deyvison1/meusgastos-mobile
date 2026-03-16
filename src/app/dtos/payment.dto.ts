import { BaseDTO } from './base/base.dto';
import { DebtDTO } from './debt.dto';

export interface PaymentDTO extends BaseDTO {
  amount: number;
  method: string;
  debt: DebtDTO;
  paymentDate: Date;
  description: string;
  status: string;
  reference: string;
}
