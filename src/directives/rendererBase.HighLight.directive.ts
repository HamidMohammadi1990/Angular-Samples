import { Directive, ElementRef, HostListener, OnInit, Renderer2, HostBinding, Input } from "@angular/core";

@Directive({
    standalone: true,
    selector: "[RendererBaseHighLight]"
})
export class RendererBaseHighLight implements OnInit {
    @Input('defaultColor')
    defaultColor: string = 'blue';

    @Input('hoverColor')
    hoverColor: string = 'blue';    

    @HostBinding('style.backgroundColor') backColor: string = '';

    constructor(private element: ElementRef, private renderer: Renderer2) {
    }

    ngOnInit(): void {
        // this.renderer.setStyle(this.element.nativeElement, 'background-color', 'lightblue');
        this.backColor = this.defaultColor;
    }

    @HostListener('mouseenter')
    changeColor() {
        // this.renderer.setStyle(this.element.nativeElement, 'background-color', 'blue');
        this.backColor = this.hoverColor;
    }

    @HostListener('mouseout')
    resetColor() {
        // this.renderer.setStyle(this.element.nativeElement, 'background-color', 'lightblue');
        this.backColor = this.defaultColor;
    }
}