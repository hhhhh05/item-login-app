import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Item {
  id: number;
  name: string;
  stock: number;
}

@Injectable({
  providedIn: 'root',
})

export class ItemService {

  private apiURL = "http://127.0.0.1:8000/api";

  constructor (private http:HttpClient) {}

  getItem():Observable<Item[]>{
    return this.http.get<Item[]>(this.apiURL+"/items");
  }

  CreateItem(data: Item): Observable<Item>{
    return this.http.post<Item>(this.apiURL + "/items", data);
}

  findItems(id:string):Observable<Item>{
    return this.http.get<Item>(this.apiURL+"/items/"+id);
  }

   updateItem(id:string, data: Item): Observable<Item>{
    return this.http.put<Item>(this.apiURL + "/items/"+id, data);
  }

  deleteItem(id: number): Observable<any>{
    return this.http.delete<any>(this.apiURL + "/items/"+id);
  }

}
