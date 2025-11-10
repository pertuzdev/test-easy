import { deleteApi, get, post, put } from '..';
import { Api } from '../api-end-point';

export const createCard = (body) => {
  const data = {
    expiration: body.expiration,
    card_number: body.cardNumber,
    security_code: body.cvv,
    first_name: body.first_name,
    last_name: body.last_name,
    country: body.countryCode,
    address: body.address,
    city: body.city,
  };
  return post(`${Api.CARDS_API}`, { body: data, user: body });
};

export const createBillCentrixCard = (body) => {
  const data = {
    numberCreditCard: body.numberCreditCard,
    expMonthCreditCard: body.expMonthCreditCard,
    expYearCreditCard: body.expYearCreditCard,
    cvv: body.cvv,
    nameHolderCreditCard: body.nameHolderCreditCard,
  };
  return post(`${Api.CARDS_BILLCENTRIX_API}`, { body: data, user: body });
};

export const createPaymentForOrder = (body) => {
  return post(`${Api.PAYMENT_ITEMS}`, { body: body?.payload, user: body });
};

export const getPaymentCards = (body) => {
  return get(`${Api.CARDS_API}`, { user: body });
};

export const addDefaultCard = (body) => {
  return put(`${Api.DEFAULT_CARD_API}/${body.id}/default`, { user: body });
};

export const deletePaymentCard = (body) => {
  return deleteApi(`${Api.CARDS_API}/${body.itemId}`, { user: body });
};

export const transactionDetails = (body) => {
  return get(`${Api.TRANSACTIONS_API}/${body.transactionId}`, { user: body });
};

export const getCoupon = (body) => {
  return get(`${Api.COUPONS_API}/${body.couponValue}`, { user: body });
};

export const doAppointmentPayment = (body) => {
  const data = {
    appointment_id: body.appointment_id,
    amount: body.amount,
    currency: 'USD',
    capture: true,
    card_token: body.cardToken,
    coupon: body.coupon,
  };
  return post(`${Api.APPOINTMENTS_PAY}`, { body: data, user: body });
};
export const doBeneficiaryPayment = (body) => {
  const data = {
    quantity: body.quantity,
    amount: body.amount,
    currency: 'USD',
    capture: true,
    coupon: body.coupon,
    card_token: body.cardToken,
  };
  return post(`${Api.BENEFICIARY_API}`, { body: data, user: body });
};
