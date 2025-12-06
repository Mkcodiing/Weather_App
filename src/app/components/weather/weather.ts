import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { DomSanitizer, SafeStyle } from '@angular/platform-browser';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './weather.html',
  styleUrls: ['./weather.css']
})
export class WeatherComponent {
  city: string = '';
  weatherData: any = null;
  errorMsg: string = '';
  backgroundUrl: SafeStyle = '';

  private apiKey = '7398c94dd096ecf28d9c1c9f96ce0df2'; // 🔑 OpenWeather API key
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient, private sanitizer: DomSanitizer) {}

  getWeather() {
    this.errorMsg = '';
    this.weatherData = null;

    if (!this.city.trim()) {
      this.errorMsg = 'Please enter a city name.';
      return;
    }

    const url = `${this.apiUrl}?q=${this.city}&units=metric&appid=${this.apiKey}`;
    this.http.get(url).subscribe({
      next: (data) => {
        this.weatherData = data;

        // ✅ Use Unsplash for dynamic city background
        const imageUrl = `https://source.unsplash.com/1600x900/?${this.city},landmark,city`;
        this.backgroundUrl = this.sanitizer.bypassSecurityTrustStyle(`url('${imageUrl}')`);

        console.log('Background Image:', imageUrl);
      },
      error: () => {
        this.errorMsg = 'City not found or API error.';
        this.backgroundUrl = '';
      }
    });
  }
}
