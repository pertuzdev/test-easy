import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);

export const deliveryCompanies = [0, 4];

export function isDeliveryCompany(companyType) {
  return deliveryCompanies.includes(companyType);
}

export const deliveryTimings = {
  'America/Managua': { startTime: '7:00 AM', endTime: '10:00 PM' },
  'America/Panama': { startTime: '8:00 AM', endTime: '11:00 PM' },
  'America/Guatemala': { startTime: '7:00 AM', endTime: '10:00 PM' },
  'America/El_Salvador': { startTime: '7:00 AM', endTime: '10:00 PM' },
  'America/Tegucigalpa': { startTime: '7:00 AM', endTime: '10:00 PM' },
  'America/Bogota': { startTime: '8:00 AM', endTime: '11:00 PM' },
  'America/Mexico_City': { startTime: '7:00 AM', endTime: '10:00 PM' },
  'America/Buenos_Aires': { startTime: '10:00 AM', endTime: '01:00 AM' },
  'America/Belize': { startTime: '7:00 AM', endTime: '10:00 PM' },
  'America/Lima': { startTime: '8:00 AM', endTime: '11:00 PM' },
  'America/Caracas': { startTime: '9:00 AM', endTime: '12:00 PM' },
};

function checkDeliveryAvailable(companyType, tmz) {
  if (!deliveryCompanies.includes(companyType)) {return true;}

  const fmt = 'hh:mm A';

  const now = dayjs().tz(tmz);

  const { startTime, endTime } = deliveryTimings[tmz];
  const start = dayjs.tz(startTime, fmt, tmz);
  const end = dayjs.tz(endTime, fmt, tmz);

  if (end.isBefore(start)) {
    // handle overnight delivery windows (e.g. 10 PM - 2 AM)
    return now.isAfter(start) || now.isBefore(end);
  }

  return now.isAfter(start) && now.isBefore(end);
}

export default checkDeliveryAvailable;
