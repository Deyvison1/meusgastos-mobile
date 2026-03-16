import { PageDTO } from './base/page.dto';
import { CreditDTO } from './credit.dto';

export interface CreditPageDTO {
  page: PageDTO<CreditDTO[]>;
  totalCredits: number;
  totalDebtsWithPaymentsInStatusCOMPLETED: number;
}
