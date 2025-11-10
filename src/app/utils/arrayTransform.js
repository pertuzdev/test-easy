import { COMPANY_TYPE, EXCHANGE_RATES } from './constants';

export const transformData = (data) => {
  const result = {};

  data.forEach(({ date, slots }) => {
    result[date] = slots;
  });

  return result;
};

export const getCompanyTypeString = (typeNumber) => {
  const typeString = Object.keys(COMPANY_TYPE).find(
    key => COMPANY_TYPE[key] === typeNumber
  );

  return typeString || 'UNKNOWN_TYPE';
};


export const convertToUSD = (amount, fromCurrency) => {
  fromCurrency = fromCurrency.toUpperCase();
  if (!EXCHANGE_RATES[fromCurrency]) {
    return amount;
  }
  return (amount / EXCHANGE_RATES[fromCurrency]).toFixed(2);
};

export function convertFromUSD(amount, toCurrency) {
  if (!EXCHANGE_RATES[toCurrency]) {
    return amount;
  }

  const exchangeRate = EXCHANGE_RATES[toCurrency];
  const convertedAmount = amount * exchangeRate;
  return parseFloat(convertedAmount.toFixed(2));
}

export const toUnixTimestamp = (dateString) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    const fallbackDate = new Date('2000-01-01');
    return Math.floor(fallbackDate.getTime() / 1000);
  }

  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    const fallbackDate = new Date('2000-01-01');
    return Math.floor(fallbackDate.getTime() / 1000);
  }

  return Math.floor(date.getTime() / 1000);
};


export const isValidDateFormat = (dateString) => {
  const regex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

  if (!regex.test(dateString)) {
    return false;
  }

  // Verificar si la fecha es válida en el calendario
  const date = new Date(dateString);
  return date.toISOString().startsWith(dateString);
};

export const getYearFromDate = (dateString) => {
  return dateString.split('-')[0];
};


export const getAgeRangeFromYear = (birthYear) => {
  if (typeof birthYear !== 'number' || birthYear < 1900) { return false; }

  const currentYear = new Date().getFullYear();
  const age = currentYear - birthYear;

  if (age >= 18 && age <= 24) { return '18-24'; }
  if (age >= 25 && age <= 34) { return '25-34'; }
  if (age >= 35 && age <= 44) { return '35-44'; }
  if (age >= 45 && age <= 54) { return '45-54'; }
  if (age >= 55 && age <= 64) { return '55-64'; }
  if (age >= 65) { return '65-120'; }

  return false;
};

export const stringifyError = (error) => {
  if (error instanceof Error) {
    return error;
  } else {
    return new Error(JSON.stringify(error));
  }
};

export const getLatLngByCountry = (country) => {
  const locations = {
    // América Central
    'Guatemala': { latitude: 14.6349, longitude: -90.5069 },
    'El Salvador': { latitude: 13.6929, longitude: -89.2182 },
    'Honduras': { latitude: 14.0723, longitude: -87.1921 },
    'Nicaragua': { latitude: 12.1364, longitude: -86.2514 },
    'Costa Rica': { latitude: 9.9281, longitude: -84.0907 },
    'Panama': { latitude: 8.9824, longitude: -79.5199 },

    // Sudamérica
    'Argentina': { latitude: -34.6037, longitude: -58.3816 },
    'Bolivia': { latitude: -16.5000, longitude: -68.1500 },
    'Brasil': { latitude: -15.7939, longitude: -47.8828 },
    'Chile': { latitude: -33.4489, longitude: -70.6693 },
    'Colombia': { latitude: 4.7110, longitude: -74.0721 },
    'Ecuador': { latitude: -0.1807, longitude: -78.4678 },
    'Paraguay': { latitude: -25.2637, longitude: -57.5759 },
    'Peru': { latitude: -12.0464, longitude: -77.0428 },
    'Uruguay': { latitude: -34.9011, longitude: -56.1645 },
    'Venezuela': { latitude: 10.4806, longitude: -66.9036 },
  };

  return locations[country] || { latitude: 40.7128, longitude: -74.0060 };
};
