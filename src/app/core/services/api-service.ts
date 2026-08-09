import { inject, Service } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class ApiService {
  /**
   * HTTP client used by all API methods.
   */
  private readonly httpClient = inject(HttpClient);

  /**
   * Internal helper to build headers from an optional string list.
   * Transforms ["Key: Value"] into HttpHeaders object.
   */
  private buildHeaders(headers?: string[]): { headers: HttpHeaders } {
    let httpHeaders = new HttpHeaders().set('Content-Type', 'application/json; charset=utf-8');

    if (headers) {
      headers.forEach((headerStr) => {
        const [name, ...rest] = headerStr.split(':');
        const value = rest.join(':').trim();
        if (name && value) {
          httpHeaders = httpHeaders.set(name.trim(), value);
        }
      });
    }
    return { headers: httpHeaders };
  }

  /**
   * GET as Blob (file download).
   * @param url API endpoint
   * @param headers Optional array of header strings
   */
  getBlob(url: string, headers?: string[]): Observable<Blob> {
    const options = {
      ...this.buildHeaders(headers),
      responseType: 'blob' as 'json',
    };
    return this.httpClient.get<Blob>(url, options);
  }

  /**
   * GET JSON/resource data.
   * @template T The expected return type (e.g. Product[])
   */
  get<T>(url: string, headers?: string[]): Observable<T> {
    return this.httpClient.get<T>(url, this.buildHeaders(headers));
  }

  /**
   * POST create resource.
   * @template T The expected return type of the created resource
   */
  post<T>(url: string, data: any, headers?: string[]): Observable<T> {
    const body = typeof data === 'string' ? data : JSON.stringify(data);
    return this.httpClient.post<T>(url, body, this.buildHeaders(headers));
  }

  /**
   * PUT replace resource.
   * @template T The expected return type
   */
  put<T>(url: string, data: any, headers?: string[]): Observable<T> {
    const body = typeof data === 'string' ? data : JSON.stringify(data);
    return this.httpClient.put<T>(url, body, this.buildHeaders(headers));
  }

  /**
   * PATCH partial update.
   * @template T The expected return type
   */
  patch<T>(url: string, data: any, headers?: string[]): Observable<T> {
    const body = typeof data === 'string' ? data : JSON.stringify(data);
    return this.httpClient.patch<T>(url, body, this.buildHeaders(headers));
  }

  /**
   * DELETE resource.
   * @template T The expected return type (usually {} or the deleted object)
   */
  delete<T>(url: string, headers?: string[]): Observable<T> {
    return this.httpClient.delete<T>(url, this.buildHeaders(headers));
  }
}
