import { Component } from '@angular/core';
import { FxDirective } from '../shared/fx.directive';

@Component({
  selector: 'app-new-footer',
  standalone: true,
  imports: [FxDirective],
  templateUrl: './new-footer.component.html',
  styleUrl: './new-footer.component.css'
})
export class NewFooterComponent {

}
