import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';

export interface Product {
  id: string;
  name: string;
  price: number;
  sellerId: string;
  stock: number;
  unitType: string;
  specifications: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface ProductRequest {
  name: string;
  price: number;
  sellerId: string;
  stock: number;
  unitType: string;
  specifications?: Record<string, string>;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(`${API_BASE_URL}/products`);
  }

  getById(id: string): Observable<Product> {
    return this.http.get<Product>(`${API_BASE_URL}/products/${id}`);
  }

  create(payload: ProductRequest): Observable<Product> {
    return this.http.post<Product>(`${API_BASE_URL}/products`, payload);
  }

  update(id: string, payload: ProductRequest): Observable<Product> {
    return this.http.put<Product>(`${API_BASE_URL}/products/${id}`, payload);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${API_BASE_URL}/products/${id}`);
  }
}
