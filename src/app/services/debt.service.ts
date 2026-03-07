import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { DebtDTO } from '../dtos/debt.dto';

@Injectable({
  providedIn: 'root',
})
export class DebtService extends HttpService {
  private url = environment.pathApi + '/debt';

  getAll(): Observable<DebtDTO[]> {
    return this.http.get<DebtDTO[]>(this.url);
  }

  add(debt: DebtDTO): Observable<DebtDTO> {
    return this.http.post<DebtDTO>(this.url, debt);
  }

  update(id: string, debt: DebtDTO): Observable<DebtDTO> {
    return this.http.put<DebtDTO>(`${this.url}/${id}`, debt);
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  calculate(valor: string): Observable<any> {
    return this.http.get<any>(`${this.url}/calculate`, {
      params: { valor: valor },
    });
  }
}
