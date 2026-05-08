import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'firstThree',
})
export class FirstThreePipe implements PipeTransform {
  transform(value: string): string {
    
    return value.split(' ').slice(0, 3).join(' ');
    
  }
}
