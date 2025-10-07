import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductComment } from './product-comment';

describe('ProductComment', () => {
  let component: ProductComment;
  let fixture: ComponentFixture<ProductComment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductComment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductComment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
