import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'filter'
    //pure: false set by scenario update data after filter
})
export class FilterPipe implements PipeTransform {
    transform(data: any[], keySearch: string, param: string) {
        if (param.length == 0 || param == '')
            return data;

        return data.filter(x => x[keySearch] == param);
    }
}