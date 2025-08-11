// src/app/shared/models/currency.model.ts
export interface CurrencyInfo {
  symbol: string;
  name: string;
  symbol_native: string;
  decimal_digits: number;
  rounding: number;
  code: string;
  name_plural: string;
  type: string;
}

export interface CurrencyList {
  [code: string]: CurrencyInfo; // e.g. { "USD": "United States Dollar" }
}

export interface ConversionResult {
  from: string;
  to: string;
  amount: number;
  rate: number;
  result: number;
}
