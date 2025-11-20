import { Component } from '@angular/core';
import { PdfCombineComponent } from './pdf-combine/pdf-combine.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfCombineComponent],
  template: '<app-pdf-combine></app-pdf-combine>',
  styles: []
})
export class AppComponent {
  title = 'PDF Combine';
}

