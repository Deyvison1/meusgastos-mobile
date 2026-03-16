import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { environment } from 'src/environments/environment';
import { ApiResponseDTO } from '../dtos/base/api-response.dto';
import { KeyValueDTO } from '../dtos/key-value.dto';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EnumsService extends HttpService {
  private url = environment.pathApi + '/enums';

  getPaymentMethods(): Observable<ApiResponseDTO<KeyValueDTO[]>> {
    return this.http.get<ApiResponseDTO<KeyValueDTO[]>>(
      `${this.url}/payment-methods`,
    );
  }
}
