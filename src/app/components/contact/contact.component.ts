import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
import { Contact } from '../../models/contact.model';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactsComponent implements OnInit {
  contactForm: FormGroup;
  contacts: Contact[] = [];
  isEditing = false;
  selectedId: number | null = null;

  constructor(private fb: FormBuilder, private contactService: ContactService) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phones: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.contactService.contacts$.subscribe(data => this.contacts = data);
  }

  get phones() {
    return this.contactForm.get('phones') as FormArray;
  }

  addPhone(value: string = '') {
    this.phones.push(this.fb.control(value, Validators.required));
  }

  removePhone(index: number) {
    this.phones.removeAt(index);
  }

  onSubmit() {
    if (this.contactForm.invalid) return;

    const contactData: Contact = this.contactForm.value;

    if (this.isEditing && this.selectedId) {
      this.contactService.updateContact(this.selectedId, contactData).subscribe({
        next: () => this.resetForm(),
        error: (err) => alert('Error al actualizar: ' + err.message)
      });
    } else {
      this.contactService.saveContact(contactData).subscribe({
        next: () => this.resetForm(),
        error: (err) => alert('Error al crear: ' + err.message)
      });
    }
  }

  editContact(contact: Contact) {
    this.isEditing = true;
    this.selectedId = contact.id!;
    this.phones.clear();
    contact.phones.forEach(p => this.addPhone(p));

    this.contactForm.patchValue({
      name: contact.name,
      lastName: contact.lastName,
      email: contact.email
    });
  }

  deleteContact(id: number) {
    if (confirm('¿Estás seguro de eliminar este contacto?')) {
      this.contactService.deleteContact(id).subscribe();
    }
  }
  
  resetForm() {
    this.isEditing = false;
    this.selectedId = null;
    this.contactForm.reset();
    this.phones.clear();
  }
}