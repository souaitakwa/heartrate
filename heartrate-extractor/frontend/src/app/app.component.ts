import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="container">
      <h1>HeartRate Extractor</h1>

      <label for="logInput">Log String:</label>
      <textarea
        id="logInput"
        [(ngModel)]="logString"
        rows="4"
        placeholder="Enter log string...">
      </textarea>

      <button (click)="extractHeartRates()" [disabled]="loading">
        {{ loading ? 'Extracting...' : 'Extract HeartRates' }}
      </button>

      <div class="result" *ngIf="result !== null">
        <h3>Result:</h3>
        <pre>{{ result | json }}</pre>
      </div>

      <div class="error" *ngIf="error">
        {{ error }}
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    h1 {
      margin-top: 0;
      color: #333;
    }
    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
    }
    textarea {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-family: monospace;
      font-size: 14px;
      resize: vertical;
    }
    button {
      margin-top: 15px;
      padding: 12px 24px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
    }
    button:hover:not(:disabled) {
      background: #0056b3;
    }
    button:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    .result {
      margin-top: 20px;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 4px;
    }
    .result h3 {
      margin-top: 0;
    }
    pre {
      margin: 0;
      font-size: 18px;
      color: #28a745;
    }
    .error {
      margin-top: 15px;
      padding: 12px;
      background: #f8d7da;
      color: #721c24;
      border-radius: 4px;
    }
  `]
})
export class AppComponent {
  logString = 'LOG_01: HeartRate=72bpm; STATUS=OK | LOG_02: HeartRate= 85 ; STATUS=WARN | LOG_03: HeartRate=error; STATUS=FAIL';
  result: number[] | null = null;
  error = '';
  loading = false;

  constructor(private http: HttpClient) {}

  extractHeartRates(): void {
    this.loading = true;
    this.error = '';
    this.result = null;

    this.http.post<{ heartRates: number[] }>('http://localhost:3000/api/extract-heartrates', {
      logString: this.logString
    }).subscribe({
      next: (response) => {
        this.result = response.heartRates;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to extract heart rates. Make sure the backend is running.';
        this.loading = false;
      }
    });
  }
}
