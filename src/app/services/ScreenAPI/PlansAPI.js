import { deleteApi, get, post, put } from '..';
import { Api } from '../api-end-point';

export const GetBeneficiary = (body) => {
  return get(`${Api.BENEFICIARY}`, { user: body });
};
export const CreateBeneficiary = (body) => {
  let data;
  body.younger
    ? (data = {
        younger: body.younger,
        email: body.email,
        first_name: body?.firstName,
        last_name: body?.lastName,
        avatar: body?.avatar,
        phone_number: body?.phoneNumber,
        date_of_birth: body?.dob,
        height: body?.height,
        weight: body?.weight,
        type_of_blood: body?.bloodGroup,
        sex: body?.gender,
      })
    : (data = {
        younger: body.younger,
        email: body.email,
      });
  return post(`${Api.BENEFICIARY}`, { body: data, user: body });
};
export const DeleteBeneficiary = (body) => {
  return deleteApi(`${Api.BENEFICIARY}/${body.id}`, { user: body });
};

export const GetAvailablePlans = (body) => {
  return get(`${Api.PLANS}/available`, { user: body });
};
export const GetYourEspecialist = (body) => {
  return get(`${Api.PLANS}/specialists`, { user: body });
};
export const GetYourExams = (body) => {
  return get(`${Api.PLANS}/analyses`, { user: body });
};

export const cancelPlan = (body) => {
  const data = new FormData();
  body?.reason ? data.append('reason', body?.reason) : null;
  body?.would_subscribe_again
    ? data.append('would_subscribe_again', body?.would_subscribe_again)
    : null;

  body?.would_subscribe_again_reason
    ? data.append('would_subscribe_again_reason', body.would_subscribe_again_reason)
    : null;

  return post(`${Api.PLANS}/cancel/${body.planId}`, { body: data, user: body, type: 'form' });
};

export const buyPlan = (body) => {
  const data = {
    currency: body?.currency,
    capture: true,
    card_token: body.cardToken,
    plan_id: body.planId,
    plan_duration: body.duration,
    renew: 1,
    coupon: body?.coupon ? body.coupon : '',
  };
  return post(`${Api.PAYMENT_PLAN}`, { body: data, user: body });
};

export const getUpgradeInformation = (body) => {
  return get(`${Api.PLANS}/upgrade/${body.planId}?period=${body.period}`, { user: body });
};
export const getDowngradeInformation = (body) => {
  return get(`${Api.PLANS}/downgrade/${body.planId}?period=${body.period}`, { user: body });
};
export const downgradePlan = (body) => {
  return put(`${Api.PLANS}/downgrade/${body.planId}`, { user: body });
};
export const upgradePlan = (body) => {
  const data = new FormData();
  data.append('currency', 'USD');
  data.append('card_token', body.card_token);
  body?.coupon ? data.append('coupon', body.coupon) : null;
  data.append('period', body.period);
  return post(`${Api.PLAN_UPGRADE}/${body.planId}`, { body: data, user: body, type: 'form' });
};
