import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { CreditDTO, CreditFilterDTO } from '../dtos/credit.dto';
import { ApiResponseDTO } from '../dtos/base/api-response.dto';
import { PageConfigDTO } from '../dtos/base/page-config.dto';
import { buildPaginationParams } from '../utils/http-utils';
import { CreditPageDTO } from '../dtos/credit-page.dto';

@Injectable({
  providedIn: 'root',
})
export class CreditService extends HttpService {
  private url = environment.pathApi + '/credits';

  getAll(
    pageConfig: PageConfigDTO<CreditFilterDTO>,
  ): Observable<ApiResponseDTO<CreditPageDTO>> {
    const params = buildPaginationParams(pageConfig);
    return this.http.get<ApiResponseDTO<CreditPageDTO>>(this.url, {
      params,
    });
  }

  add(debt: CreditDTO): Observable<ApiResponseDTO<CreditDTO>> {
    return this.http.post<ApiResponseDTO<CreditDTO>>(this.url, debt);
  }

  update(id: string, debt: CreditDTO): Observable<ApiResponseDTO<CreditDTO>> {
    return this.http.put<ApiResponseDTO<CreditDTO>>(`${this.url}/${id}`, debt);
  }

  remove(id: string): Observable<ApiResponseDTO<void>> {
    return this.http.delete<ApiResponseDTO<void>>(`${this.url}/${id}`);
  }
}
