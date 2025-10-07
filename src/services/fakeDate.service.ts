import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { FakeDataModel } from "../models/FakeDataModel";
import { catchError, throwError } from "rxjs";

@Injectable({
    providedIn: 'root'
})

export class FakeDateService {
    constructor(private http: HttpClient) {
    }

    async getProduct(id: number) {
        return this.http
            .get<FakeDataModel>(`https://dummyjson.com/products/${id}`)
            .pipe(catchError(this.errorHandler))
            .subscribe((response) => {
                return response;
            });
    }

    private errorHandler(error: any) {
        if (error.status === 404)
            return throwError(() => new Error('not found'));

        return throwError(() => new Error(error))
    }
}