import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})

export class ProductService {
    getAll(): ProductModel[] {
        var products = [
            { Id: 1, Name: 'Laptop 1', Price: 10000 },
            { Id: 2, Name: 'Laptop 2', Price: 12000 },
            { Id: 3, Name: 'Laptop 3', Price: 13000 },
            { Id: 4, Name: 'Laptop 4', Price: 10000 },
            { Id: 5, Name: 'Laptop 5', Price: 14000 },
            { Id: 6, Name: 'Laptop 6', Price: 15000 },
            { Id: 7, Name: 'Laptop 7', Price: 16000 },
        ];

        return products;
    }

    get(id: number): ProductModel {
        var products = this.getAll();
        return products.filter(x => x.Id == id)[0];
    }
}