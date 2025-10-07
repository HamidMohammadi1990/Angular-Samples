import { RouterLink } from '@angular/router';
import { Component, Input } from '@angular/core';
import { Shorten } from "../custome-pipes/shorten.pipe";
import { UpperCasePipe, DecimalPipe } from '@angular/common'

@Component({
  standalone: true,
  selector: 'app-product',
  templateUrl: './product.componenet.html',
  styleUrl: './product.componenet.css',
  imports: [RouterLink, UpperCasePipe, DecimalPipe, Shorten]
})
export class ProductComponenet {
  @Input()
  product: ProductModel = { Id: 0, Name: '', Price: 0 };
}