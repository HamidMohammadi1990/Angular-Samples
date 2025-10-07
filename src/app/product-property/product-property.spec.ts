import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductProperty } from './product-property';

describe('ProductProperty', () => {
  let component: ProductProperty;
  let fixture: ComponentFixture<ProductProperty>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductProperty]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductProperty);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
