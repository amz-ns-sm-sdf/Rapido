// Shared types and constants for all apps

export const RIDE_TYPES = {
  BIKE_TAXI: 'bike_taxi',
  AUTO: 'auto',
  CAB: 'cab',
};

export const RIDE_STATUS = {
  REQUESTED: 'REQUESTED',
  CAPTAIN_ASSIGNED: 'CAPTAIN_ASSIGNED',
  CAPTAIN_ARRIVING: 'CAPTAIN_ARRIVING',
  RIDE_STARTED: 'RIDE_STARTED',
  RIDE_COMPLETED: 'RIDE_COMPLETED',
  PAYMENT_PROCESSED: 'PAYMENT_PROCESSED',
  RATED: 'RATED',
  CANCELLED: 'CANCELLED',
};

export const PAYMENT_METHODS = {
  WALLET: 'wallet',
  CARD: 'card',
  CASH: 'cash',
};

export const CAPTAIN_STATUS = {
  OFFLINE: 'offline',
  ONLINE: 'online',
  ON_RIDE: 'on_ride',
};

export const API_ENDPOINTS = {
  AUTH_SEND_OTP: '/auth/send-otp',
  AUTH_VERIFY_OTP: '/auth/verify-otp',
  RIDE_BOOK: '/ride/book',
  RIDE_STATUS: '/ride/:rideId',
  RIDE_UPDATE: '/ride/:rideId/status',
  CAPTAIN_PROFILE: '/captain/profile',
  CAPTAIN_LOCATION: '/captain/location',
  PAYMENT_CREATE: '/payment/create-order',
  PAYMENT_VERIFY: '/payment/verify',
  RATING_CREATE: '/rating',
};

export const INCENTIVE_TYPES = {
  RAIN: 'rain',
  LONG_PICKUP: 'long_pickup',
  DAILY: 'daily',
  WEEKLY: 'weekly',
};

export const COLORS = {
  PRIMARY: '#FF6B00',
  SUCCESS: '#4CAF50',
  ERROR: '#FF0000',
  WARNING: '#FFA500',
  INFO: '#2196F3',
};
