import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  protected readonly title = signal('User System');

  // 🔹 Registered Data
  regName = '';
  regAddress = '';
  regPincode = '';
  regDob = '';
  regEmail = '';
  regPassword = '';

  // 🔹 Profile Data
  profileName = '';
  profileEmail = '';
  profileAddress = '';
  profileDob = '';

  isLoggedIn = false;

  // ✅ REGISTER
  register(
    name: string,
    address: string,
    pincode: string,
    dob: string,
    email: string,
    password: string
  ) {
    this.regName = name;
    this.regAddress = address;
    this.regPincode = pincode;
    this.regDob = dob;
    this.regEmail = email;
    this.regPassword = password;

    alert('Registered Successfully!');
  }

  // ✅ LOGIN
  login(email: string, password: string) {
    if (email === this.regEmail && password === this.regPassword) {
      this.isLoggedIn = true;

      this.profileName = this.regName;
      this.profileEmail = this.regEmail;
      this.profileAddress = this.regAddress;
      this.profileDob = this.regDob;

    } else {
      alert('Invalid Credentials');
    }
  }
}