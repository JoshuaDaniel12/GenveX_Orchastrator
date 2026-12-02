import { CurrencyKey } from '@/types/user';

/* ============================================================
   CURRENCY CONFIGURATION
   
   Exchange rates are approximate mid-market rates.
   IMPORTANT: Historical financial records should NOT be blindly
   converted. Always document the exchange-rate basis when
   converting values.
   ============================================================ */

interface CurrencyConfig {
  key: CurrencyKey;
  name: string;
  symbol: string;
  code: string;
  locale: string;
  decimalPlaces: number;
  exchangeRateToUSD: number; // 1 unit of this currency = X USD
  lastUpdated: string;
}

const currencies: Record<CurrencyKey, CurrencyConfig> = {
  USD: {
    key: 'USD',
    name: 'US Dollar',
    symbol: '$',
    code: 'USD',
    locale: 'en-US',
    decimalPlaces: 2,
    exchangeRateToUSD: 1,
    lastUpdated: '2024-08-01',
  },
  EUR: {
    key: 'EUR',
    name: 'Euro',
    symbol: '€',
    code: 'EUR',
    locale: 'de-DE',
    decimalPlaces: 2,
    exchangeRateToUSD: 1.09, // 1 EUR ≈ 1.09 USD
    lastUpdated: '2024-08-01',
  },
  INR: {
    key: 'INR',
    name: 'Indian Rupee',
    symbol: '₹',
    code: 'INR',
    locale: 'en-IN',
    decimalPlaces: 0,
    exchangeRateToUSD: 0.012, // 1 INR ≈ 0.012 USD
    lastUpdated: '2024-08-01',
  },
};

/**
 * Format a value in the specified currency.
 * All internal values are stored in USD.
 */
export function formatCurrency(
  amountInUSD: number,
  targetCurrency: CurrencyKey
): string {
  const config = currencies[targetCurrency];
  const convertedAmount = convertFromUSD(amountInUSD, targetCurrency);

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.code,
    minimumFractionDigits: config.decimalPlaces,
    maximumFractionDigits: config.decimalPlaces,
  }).format(convertedAmount);
}

/**
 * Convert an amount from USD to target currency.
 */
export function convertFromUSD(
  amountInUSD: number,
  targetCurrency: CurrencyKey
): number {
  if (targetCurrency === 'USD') return amountInUSD;
  const config = currencies[targetCurrency];
  return amountInUSD / config.exchangeRateToUSD;
}

/**
 * Convert an amount from source currency to USD.
 */
export function convertToUSD(
  amount: number,
  sourceCurrency: CurrencyKey
): number {
  if (sourceCurrency === 'USD') return amount;
  const config = currencies[sourceCurrency];
  return amount * config.exchangeRateToUSD;
}

/**
 * Get the currency symbol.
 */
export function getCurrencySymbol(currency: CurrencyKey): string {
  return currencies[currency].symbol;
}

/**
 * Get all supported currencies.
 */
export function getSupportedCurrencies(): CurrencyConfig[] {
  return Object.values(currencies);
}

/**
 * Get the exchange rate basis disclaimer text.
 */
export function getExchangeRateDisclaimer(currency: CurrencyKey): string {
  const config = currencies[currency];
  return `Exchange rates are approximate mid-market rates as of ${config.lastUpdated}. Actual financial records should use rates applicable at the time of transaction.`;
}

export default currencies;
