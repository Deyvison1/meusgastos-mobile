import { PageDTO } from './base/page.dto';
import { DebtDTO } from './debt.dto';

export interface DebtPageDTO {
  page: PageDTO<DebtDTO[]>;
  totalDebts: number;
  totalDebtsWithPayments: number; 
}
