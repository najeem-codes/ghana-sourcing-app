// Ghana Import Duty Rates based on ECOWAS Common External Tariff (CET)
// Plus Ghana-specific levies: VAT, GETFUND, NHIL, ECOWAS levy, AU levy
// NOTE: These are estimates. Always verify with a licensed customs broker.

export const dutyRates = {
  electronics: {
    label: 'Electronics & Electrical',
    importDuty: 0.05,   // 5% CET band
    vat: 0.15,
    getfund: 0.025,
    nhil: 0.025,
    ecowas: 0.005,
    au: 0.002,
  },
  fashion: {
    label: 'Fashion & Clothing',
    importDuty: 0.20,   // 20% CET band
    vat: 0.15,
    getfund: 0.025,
    nhil: 0.025,
    ecowas: 0.005,
    au: 0.002,
  },
  food: {
    label: 'Food & Beverages',
    importDuty: 0.20,
    vat: 0.15,
    getfund: 0.025,
    nhil: 0.025,
    ecowas: 0.005,
    au: 0.002,
  },
  building: {
    label: 'Building Materials',
    importDuty: 0.10,   // 10% CET band
    vat: 0.15,
    getfund: 0.025,
    nhil: 0.025,
    ecowas: 0.005,
    au: 0.002,
  },
  agriculture: {
    label: 'Agriculture & Farming',
    importDuty: 0.05,
    vat: 0.0,           // some agri inputs are VAT-exempt
    getfund: 0.0,
    nhil: 0.0,
    ecowas: 0.005,
    au: 0.002,
  },
  health: {
    label: 'Health & Beauty',
    importDuty: 0.10,
    vat: 0.15,
    getfund: 0.025,
    nhil: 0.025,
    ecowas: 0.005,
    au: 0.002,
  },
  home: {
    label: 'Home & Kitchen',
    importDuty: 0.20,
    vat: 0.15,
    getfund: 0.025,
    nhil: 0.025,
    ecowas: 0.005,
    au: 0.002,
  },
  automotive: {
    label: 'Automotive',
    importDuty: 0.10,
    vat: 0.15,
    getfund: 0.025,
    nhil: 0.025,
    ecowas: 0.005,
    au: 0.002,
  },
};

export const DEFAULT_EXCHANGE_RATE = 16.5; // GHS per USD (approx)
