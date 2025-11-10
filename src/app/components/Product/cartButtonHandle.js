import { navigate } from '../../navigation/RouterServices';

export const primaryProductButtonHandle = async (item) => {
  const companyType = item?.company?.type;
  if ([3, 5, 6, 7].includes(companyType)) {
    navigate('SingleScheduleCalender');
  } else {
    navigate('Cart');
  }
};
