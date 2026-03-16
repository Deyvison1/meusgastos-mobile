import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { DebtDTO, DebtFilterDTO } from '../dtos/debt.dto';
import { ApiResponseDTO } from '../dtos/base/api-response.dto';
import { PageConfigDTO } from '../dtos/base/page-config.dto';
import { buildPaginationParams } from '../utils/http-utils';
import { DebtPageDTO } from '../dtos/debt-page.dto';

@Injectable({
  providedIn: 'root',
})
export class DebtService extends HttpService {
  private url = environment.pathApi + '/debts';

  getAll(
    pageConfig: PageConfigDTO<DebtFilterDTO>,
  ): Observable<ApiResponseDTO<DebtPageDTO>> {
    const params = buildPaginationParams(pageConfig);
    return this.http.get<ApiResponseDTO<DebtPageDTO>>(this.url, {
      params,
    });
  }

  add(debt: DebtDTO): Observable<ApiResponseDTO<DebtDTO>> {
    return this.http.post<ApiResponseDTO<DebtDTO>>(this.url, debt);
  }

  update(id: string, debt: DebtDTO): Observable<ApiResponseDTO<DebtDTO>> {
    return this.http.put<ApiResponseDTO<DebtDTO>>(`${this.url}/${id}`, debt);
  }

  remove(id: string): Observable<ApiResponseDTO<void>> {
    return this.http.delete<ApiResponseDTO<void>>(`${this.url}/${id}`);
  }
}
