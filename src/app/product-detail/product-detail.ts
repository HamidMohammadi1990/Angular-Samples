import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, ParamMap, Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
  imports: [RouterOutlet]
})
export class ProductDetail implements OnInit {
  productId: number = 0;
  product: ProductModel | null = null;

  constructor(private activatedRoute: ActivatedRoute, private productService: ProductService, private route: Router) { }

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe(params => {
      this.productId = parseInt(params.get('id') ?? '0');
      if (this.productId > 0) {
        this.product = this.productService.get(this.productId);
      }
    })
  }

  goBack() {
    // this.route.navigate([''], { queryParams: { selectedId: this.productId } });

    // relative redirect
    // حالت بهتر و پیشرفته برای هدایت کاربر
    this.route.navigate(['../../'], {
      relativeTo: this.activatedRoute,
      queryParams: { selectedId: this.productId }
    });
  }

  showComments() {
    this.route.navigate(['comments'], { relativeTo: this.activatedRoute })
  }

  showProperties() {
    this.route.navigate(['properties'], { relativeTo: this.activatedRoute })
  }
}