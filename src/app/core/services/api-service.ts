import { inject, Service } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class ApiService {
  // HTTP client used by all API methods.
  private httpClient = inject(HttpClient);

  // Default JSON content-type header.
  private headers: HttpHeaders = new HttpHeaders().set(
    'Content-Type',
    'application/json; charset=utf-8',
  );

  /**
   * Builds headers from optional string list.
   * Example headers param:
   * ["Authorization: Bearer token123", "X-Tenant-Id: demo"]
   */
  private buildHeaders(headers?: string[]): { headers: HttpHeaders } {
    let httpHeaders: HttpHeaders;
    if (!headers) {
      httpHeaders = new HttpHeaders().set('Content-Type', 'application/json; charset=utf-8');
    } else {
      httpHeaders = new HttpHeaders();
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
   * Example: getBlob("https//www.domain.com/apifiles/report.pdf", ["Authorization: Bearer token123"])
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
   * Example: get("https//www.domain.com/apiusers", ["Authorization: Bearer token123"])
   */
  get(url: string, headers?: string[]): Observable<any> {
    return this.httpClient.get(url, this.buildHeaders(headers));
  }

  /**
   * POST create resource.
   * Example: post("https//www.domain.com/apiusers", { name: "Ana" }, ["Authorization: Bearer token123"])
   */
  post(url: string, data: any, headers?: string[]): Observable<any> {
    return this.httpClient.post(url, JSON.stringify(data), this.buildHeaders(headers));
  }

  /**
   * PUT replace resource.
   * Example: put("https//www.domain.com/apiusers/42", { id: 42, name: "Ana" }, ["Authorization: Bearer token123"])
   */
  put(url: string, data: any, headers?: string[]): Observable<any> {
    return this.httpClient.put(url, JSON.stringify(data), this.buildHeaders(headers));
  }

  /**
   * PATCH partial update.
   * Example: patch("https//www.domain.com/apiusers/42", { name: "Ana Updated" }, ["Authorization: Bearer token123"])
   */
  patch(url: string, data: any, headers?: string[]): Observable<any> {
    return this.httpClient.patch(url, JSON.stringify(data), this.buildHeaders(headers));
  }

  /**
   * DELETE resource.
   * Example: delete("https//www.domain.com/apiusers/42", ["Authorization: Bearer token123"])
   */
  delete(url: string, headers?: string[]): Observable<any> {
    return this.httpClient.delete(url, this.buildHeaders(headers));
  }
}
