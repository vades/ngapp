import { Component, inject } from '@angular/core';
import { AuthService } from '@core/services';

@Component({
  selector: 'app-login-page',
  imports: [],
  templateUrl: './login-page.html',
  styles: ``,
})
export class LoginPage {
  public auth = inject(AuthService);
}
