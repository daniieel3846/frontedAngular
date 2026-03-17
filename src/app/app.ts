import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContactsComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-root',
  imports: [ContactsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'contact-frontend';
}
