import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
    standalone: true,
    selector: '[appHighlight]',
})
export class HighlightDirective implements OnInit {
    constructor(private el: ElementRef) {

    }

    @Input('appHighlight') color: string = 'yellow'
    ngOnInit(): void {
        this.el.nativeElement.style.backgroundColor = this.color;
    }
}