import { inject, Service } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment, ApiPathKey } from '@env/environment';
@Service()
export class ApiService {
  /**
   * HTTP client used by all API methods.
   */
  private readonly httpClient = inject(HttpClient);

  /**
   * Internal URL Builder
   * @param resource - The key from environment.apiPath or a raw string
   * @param segment - Optional path extension (e.g., '1', '5/orders', 'category/electronics')
   */
  private buildUrl(resource: ApiPathKey | string, segment?: string | number): string {
    // 1. Get base path from environment or use raw string
    const path = (environment.apiPath as any)[resource] || resource;
    const base = environment.apiEndpoint;

    // 2. Combine base and path
    let url = path.startsWith('http') ? path : `${base}${path}`;

    // 3. Append segment if provided
    if (segment !== undefined && segment !== null) {
      // Ensure there is a slash between path and segment
      const cleanPath = url.endsWith('/') ? url.slice(0, -1) : url;
      const cleanSegment = String(segment).startsWith('/')
        ? String(segment).slice(1)
        : String(segment);
      url = `${cleanPath}/${cleanSegment}`;
    }

    return url;
  }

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
  get<T>(
    resource: ApiPathKey | string,
    segment?: string | number,
    headers?: string[],
  ): Observable<T> {
    return this.httpClient.get<T>(this.buildUrl(resource, segment), this.buildHeaders(headers));
  }

  /**
   * POST create resource.
   * @template T The expected return type of the created resource
   */
  post<T>(resource: ApiPathKey | string, data: any, headers?: string[]): Observable<T> {
    return this.httpClient.post<T>(this.buildUrl(resource), data, this.buildHeaders(headers));
  }

  /**
   * PUT replace resource.
   * @template T The expected return type
   */
  put<T>(
    resource: ApiPathKey | string,
    segment: string | number,
    data: any,
    headers?: string[],
  ): Observable<T> {
    return this.httpClient.put<T>(
      this.buildUrl(resource, segment),
      data,
      this.buildHeaders(headers),
    );
  }

  /**
   * PATCH partial update.
   * @template T The expected return type
   */
  patch<T>(
    resource: ApiPathKey | string,
    segment: string | number,
    data: any,
    headers?: string[],
  ): Observable<T> {
    return this.httpClient.put<T>(
      this.buildUrl(resource, segment),
      data,
      this.buildHeaders(headers),
    );
  }

  /**
   * DELETE resource.
   * @template T The expected return type (usually {} or the deleted object)
   */
  delete<T>(
    resource: ApiPathKey | string,
    segment: string | number,
    headers?: string[],
  ): Observable<T> {
    return this.httpClient.delete<T>(this.buildUrl(resource, segment), this.buildHeaders(headers));
  }
}
