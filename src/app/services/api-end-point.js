export const Api = {
  //Patinet API
  LOGINAPI: 'api/v1/patient/login',
  VASTMINDZ_API: 'api/v1/patient/vastmindz',
  VITALS_API: 'api/v1/patient/vitals',
  SOCIALLOGINAPI: 'api/v1/patient/login/social',
  SIGNUPAPI: 'api/v1/patient/register',
  FORGET_PASSWORD: 'api/v1/patient/forgot-password',

  // Profile
  PERSONALINFOAPI: 'api/v1/patient',
  ME_API: 'api/v1/patient/me',
  GET_APPOINTMENT_API: 'api/v1/patient/appointments',
  GET_PRESCRIPTION_API: 'api/v1/patient/prescriptions',
  ADDRESS_API: 'api/v1/patient/addresses',
  CHANGE_AVATAR_API: 'api/v1/patient/change-avatar',
  METRICS_API: 'api/v1/patient/metrics',
  STEPS_WEEK_DATA: 'api/v1/patient/activity/steps/week',
  CHANGE_PASSWORD_API: 'api/v1/patient/change-password',
  CREDITS_API: 'api/v1/patient/credits',
  VIVANTA_CONNECT_API: 'api/v1/patient/vivanta/connect',

  // Payment Card
  CARDS_API: 'api/v1/patient/cards',
  CARDS_BILLCENTRIX_API: 'api/v1/patient/billcentrix/cards',
  DEFAULT_CARD_API: 'api/v1/patient/card',
  PAYMENT_ITEMS: 'api/v1/patient/payment/items',
  PAYMENT_PLAN: 'api/v1/patient/payment/plan',
  PLAN_UPGRADE: 'api/v1/patient/payment/plan/upgrade',
  TRANSACTIONS_API: 'api/v1/patient/transactions/byCode',
  COUPONS_API: 'api/v1/patient/coupons',

  // Conditions
  MEDICAL_CONDITIONS: 'api/v1/patient/conditions',

  // Allergies
  ALLERGIES: 'api/v1/patient/drugs',
  DRUG_ALLERGIES: 'api/v1/patient/drug-allergies',

  // Mood
  MOOD_UPDATE_API: 'api/v1/patient/moods',
  MOOD_DATA_API: 'api/v1/patient/moods/week',
  SPECIALTIES_API: 'api/v1/patient/specialties',
  DOCTOR_API: 'api/v1/patient/doctors',
  DOCTOR_API_PRIVATE: 'api/v1/patient/doctors-private',

  // Plans and beneficiary
  PLANS: 'api/v1/patient/plans',
  BENEFICIARY: 'api/v1/patient/beneficiaries',

  // Doctors
  DOCTOR_SPECIALIST: 'api/v1/patient/doctors?filter[specialist]=',

  // Medical
  MEDICAL_INFO_API: 'api/v1/patient/medical-information',
  FAVOURITE_DOCTOR_API: 'api/v1/patient/favorites',

  //Merchent APi
  PATIENTPURCHASEPRODUCTS: 'products/purchased',
  FAVORITEPRODUCT_API: 'favorites',
  DELIVERYAVAILABILITY: 'search/delivery-availability',
  ORDERS: 'orders',
  APPOINTMENTS_LAB: 'appointments',
  BANNER_API: 'banners',
  COMPANIES: 'companies',

  // Appointment
  APPOINTMENTS_PAY: 'api/v1/patient/payment/appointment',
  BENEFICIARY_API: 'api/v1/patient/payment/beneficiary',
};
