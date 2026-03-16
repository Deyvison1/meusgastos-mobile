import { BaseDTO } from './base/base.dto';

export interface CreditDTO extends BaseDTO {
  name: string;
  price: number;
  description: string;
}

export interface CreditFilterDTO {
    name: string;
  price: number;
}
