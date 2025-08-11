import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
} from "@angular/core";
import { CurrencyService } from "../../core/services/currency.service";
import {
  CurrencyList,
  ConversionResult,
} from "../../shared/models/currency.model";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatButtonModule } from "@angular/material/button";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatListModule } from "@angular/material/list";
import { MatDividerModule } from "@angular/material/divider";
import { MatCardModule } from "@angular/material/card";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatIconModule } from '@angular/material/icon';

interface ConversionRecord extends ConversionResult {
  timestamp: string;
}

@Component({
  selector: "app-converter",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatListModule,
    MatDividerModule,
    MatCardModule,
    MatTooltipModule,
    MatIconModule 
  ],
  templateUrl: "./converter.component.html",
  styleUrls: ["./converter.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConverterComponent implements OnInit {
  currencies: CurrencyList = {};
  fromCurrency: string = "USD";
  toCurrency: string = "EUR";
  amount: number = 1;
  result: number | null = null;
  loading: boolean = false;

  conversionHistory: ConversionRecord[] = [];

  constructor(
    private currencyService: CurrencyService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadCurrencies();
    this.loadHistory();
  }

  loadCurrencies() {
    this.loading = true;
    this.cdr.markForCheck();
    
    this.currencyService.getCurrencies().subscribe({
      next: (data) => {
        this.currencies = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Failed to load currencies:', error);
        this.showErrorMessage("Failed to load currencies. Please try again.");
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }

  convert() {
    if (
      !this.amount ||
      this.amount <= 0 ||
      this.fromCurrency === this.toCurrency
    ) {
      return;
    }

    this.loading = true;
    this.result = null;
    this.cdr.markForCheck();

    this.currencyService
      .convertCurrency(this.fromCurrency, this.toCurrency, this.amount)
      .subscribe({
        next: (data) => {
          this.result = data.result;
          this.addToHistory(data);
          this.loading = false;
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error('Conversion failed:', error);
          this.showErrorMessage("Conversion failed. Please try again.");
          this.loading = false;
          this.cdr.markForCheck();
        },
      });
  }

  /**
   * Swaps the from and to currencies
   */
  swapCurrencies() {
    if (this.loading) return;
    
    const temp = this.fromCurrency;
    this.fromCurrency = this.toCurrency;
    this.toCurrency = temp;
    
    // Clear result since currencies changed
    this.result = null;
    this.cdr.markForCheck();
  }

  addToHistory(conversion: ConversionResult) {
    const record: ConversionRecord = {
      ...conversion,
      timestamp: new Date().toISOString(),
    };
    
    // Add to beginning of array
    this.conversionHistory.unshift(record);
    
    // Keep maximum 50 records
    if (this.conversionHistory.length > 50) {
      this.conversionHistory = this.conversionHistory.slice(0, 50);
    }
    
    // Save to localStorage (Note: In production, consider using a service for this)
    try {
      localStorage.setItem(
        "conversionHistory",
        JSON.stringify(this.conversionHistory)
      );
    } catch (error) {
      console.error('Failed to save conversion history:', error);
    }
  }

  loadHistory() {
    try {
      const saved = localStorage.getItem("conversionHistory");
      if (saved) {
        this.conversionHistory = JSON.parse(saved);
      }
    } catch (error) {
      console.error('Failed to load conversion history:', error);
      // Reset to empty array if parsing fails
      this.conversionHistory = [];
    }
  }

  clearHistory() {
    this.conversionHistory = [];
    try {
      localStorage.removeItem("conversionHistory");
    } catch (error) {
      console.error('Failed to clear conversion history:', error);
    }
    this.cdr.markForCheck();
  }

  trackByTimestamp(index: number, item: ConversionRecord): string {
    return item.timestamp;
  }

  /**
   * Shows error message to user
   * In a real app, you might want to use a toast service or snackbar
   */
  private showErrorMessage(message: string) {
    // For now, using alert. In production, consider using MatSnackBar
    alert(message);
  }

  /**
   * Formats currency display name
   */
  getCurrencyDisplayName(currencyCode: string): string {
    const currency = this.currencies[currencyCode];
    return currency ? `${currencyCode} - ${currency.name}` : currencyCode;
  }

  /**
   * Gets currency symbol
   */
  getCurrencySymbol(currencyCode: string): string {
    const currency = this.currencies[currencyCode];
    return currency ? currency.symbol : '';
  }

  /**
   * Validates if conversion can be performed
   */
  canConvert(): boolean {
    return !!(
      this.amount && 
      this.amount > 0 && 
      this.fromCurrency && 
      this.toCurrency && 
      this.fromCurrency !== this.toCurrency &&
      !this.loading
    );
  }

  /**
   * Gets the appropriate loading message based on context
   */
  getLoadingMessage(): string {
    if (Object.keys(this.currencies).length === 0) {
      return 'Loading currencies...';
    }
    return 'Converting...';
  }
}