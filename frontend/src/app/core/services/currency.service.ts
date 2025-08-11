import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CurrencyList, ConversionResult } from '../../shared/models/currency.model';
import { environment } from '../../../environments/environment';  // import environment here

@Injectable({
  providedIn: 'root',
})
export class CurrencyService {
  private baseUrl = environment.apiUrl;  // use the URL from environment

  constructor(private http: HttpClient) {}

  getCurrencies(): Observable<CurrencyList> {
    return this.http.get<CurrencyList>(`${this.baseUrl}/list`);
  }

  convertCurrency(from: string, to: string, amount: number): Observable<ConversionResult> {
    const params = new HttpParams()
      .set('from', from)
      .set('to', to)
      .set('amount', amount.toString());

    return this.http.get<ConversionResult>(`${this.baseUrl}/convert`, { params });
  }
}
