import { Directive, Input, OnInit, TemplateRef, ViewContainerRef } from "@angular/core";

@Directive({
    selector: '[hideAfter]'
})
export class HideAfter implements OnInit {

    @Input('hideAfter')
    time: number = 5000;

    @Input('hideAfterThen') placeHolder: TemplateRef<any> | null = null;

    constructor(private template: TemplateRef<any>,
        private container: ViewContainerRef
    ) { }


    ngOnInit(): void {
        this.container.createEmbeddedView(this.template);

        setTimeout(() => {
            this.container.clear();

            if (this.placeHolder)
                this.container.createEmbeddedView(this.placeHolder)
        }, this.time);
    }
}