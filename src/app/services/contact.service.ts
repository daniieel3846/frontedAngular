import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Contact } from '../models/contact.model';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private readonly API_URL = 'http://localhost:8080/contacts';

  private contactsSubject = new BehaviorSubject<Contact[]>([]);
  contacts$ = this.contactsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.refreshContacts();
  }

  refreshContacts(): void {
    this.http.get<Contact[]>(this.API_URL).subscribe({
      next: (data) => this.contactsSubject.next(data),
      error: (err) => console.error('Error conectando con el API de Java', err)
    });
  }

  saveContact(contact: Contact): Observable<Contact> {
    return this.http.post<Contact>(this.API_URL, contact).pipe(
      tap(() => this.refreshContacts())
    );
  }

  updateContact(id: number, contact: Contact): Observable<Contact> {
    return this.http.put<Contact>(`${this.API_URL}?id=${id}`, contact).pipe(
      tap(() => this.refreshContacts())
    );
  }

  deleteContact(id: number): Observable<void> {
    console.log('Intentando borrar ID:', id);
    return this.http.delete<void>(`${this.API_URL}?id=${id}`).pipe(
      tap(() => this.refreshContacts())
    );
  }
}