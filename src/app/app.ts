import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  ErrorHandler,
  OnChanges,
  OnDestroy,
  OnInit,
  signal,
  SimpleChanges
} from '@angular/core';
import { interval, Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Register } from "./Register/Register";
import { FakeDataModel } from '../models/FakeDataModel';
import { HeaderComponent } from "./header/header.component";
import { ProductService } from '../services/product.service';
import { FakeDateService } from '../services/fakeDate.service';
import { UserComponent } from "./user.component/user.component";
import { HideAfter } from '../directives/structuralDirective.HideASfter';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { ProductComponenet } from "./product.componenet/product.componenet";
import { HighlightDirective } from '../directives/AppBaseHighLight.directive';
import { RendererBaseHighLight } from '../directives/rendererBase.HighLight.directive';
import { SignIn } from "./sign-in/sign-in";
import { FilterPipe } from "./custome-pipes/filter.pipe";
import { FormsModule } from '@angular/forms';
import { AppErrorHandler } from '../common/error-handling';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent, CommonModule, ProductComponenet,
    Register, UserComponent, HighlightDirective, RendererBaseHighLight,
    HideAfter, RouterOutlet, RouterLink,
    SignIn, FilterPipe, FormsModule
  ],
  templateUrl: './app.html',
  providers: [{provide: ErrorHandler, useClass: AppErrorHandler}],
  styleUrl: './app.css'
})
export class App implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  protected readonly title = signal('Edition.AdminPanel');

  isDisabled = false;
  servers: string[] = [];
  products: ProductModel[] = [];
  users: RegisterModel[] = [];
  numberForSwitch: number = 4;
  selectedId: number | null = null;
  searchProduct: string = '';

  myObservable = new Observable((subscribe) => {
    setTimeout(() => {
      subscribe.next(1);
    }, 1000);

    setTimeout(() => {
      subscribe.next(2);
    }, 2000);

    setTimeout(() => {
      subscribe.next(3);
    }, 3000);

    setTimeout(() => {
      subscribe.error(new Error('something is wrong ...'));
    }, 4000);

    setTimeout(() => {
      subscribe.complete();
    }, 4000);
  });


  counterObservable = interval(1000);
  counterSub: any;

  constructor(private fakeService: FakeDateService, private productService: ProductService, private router: ActivatedRoute) {
    this.products = this.productService.getAll();

    setTimeout(() => {
      this.isDisabled = true;
    }, 10000);
  }

  // life cycles
  // ----------------------------------------------------
  ngOnDestroy(): void {
    // throw new Error('Method not implemented.');
  }
  ngAfterViewChecked(): void {
    // throw new Error('Method not implemented.');
  }
  ngAfterViewInit(): void {
    // throw new Error('Method not implemented.');
  }
  ngAfterContentChecked(): void {
    // throw new Error('Method not implemented.');
  }
  ngAfterContentInit(): void {
    // throw new Error('Method not implemented.');
  }
  ngDoCheck(): void {
    // throw new Error('Method not implemented.');
  }
  ngOnChanges(changes: SimpleChanges): void {
    // throw new Error('Method not implemented.');
  }
  ngOnInit(): void {

    this.counterSub = this.counterObservable.subscribe({
      next: (value) => {
        console.log(value);
      }
    });

    // throw new Error('Method not implemented.');

    // this.myObservable.subscribe((val) => {
    //   console.log(val);
    // }, (error) => {
    //   console.log(error.message);
    // }, () => {
    //   console.log('completed successfully');
    // })

    this.myObservable.subscribe({
      next: (value) => this.handleOnNext(value),
      error: (error) => this.handleOnError(error.message),
      complete: this.handleOnComplete
    })

    this.router.queryParams.subscribe(params => {
      this.selectedId = params['selectedId'] ? +params['selectedId'] : null;
    });
  }

  handleOnNext(value: any) {
    console.log(value);
  }
  handleOnError(message: any) {
    console.log(message);
  }
  handleOnComplete() {
    console.log('completed successfully');
  }


  unSubscribeTimer() {
    this.counterSub.unsubscribe();
  }
  subscribeTimer() {
    this.counterObservable.subscribe({
      next: (value) => {
        console.log(value);
      }
    })
  }
  // ----------------------------------------------------
  ClickBtnEvent(event: any) {
    console.log("Clicked Test ...");
    var value = (<HTMLInputElement>event.target).value;
    this.servers.push(value);
  }

  onRegister(model: RegisterModel) {
    this.users.push(model);
  }

  isSelected(id: number): boolean {
    return id === this.selectedId;
  }

  async getData() {
    var product: FakeDataModel = await this.fakeService.getProduct(1);
    console.log(product);
  }
}