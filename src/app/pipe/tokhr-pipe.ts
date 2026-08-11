import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tokhr',
})
export class TokhrPipe implements PipeTransform {
  transform(value: number): string {
    let total:number=Math.ceil((value*4100)/100)*100;
    return total.toLocaleString();
  }
}
