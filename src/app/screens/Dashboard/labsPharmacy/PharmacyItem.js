import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View, ImageBackground, StyleSheet, Image } from 'react-native';
// Components
import CommonHeader from '../../../components/CommonHeader';
// Assets
import { Logo } from '../../../../assets';
import { DeliveryIcon } from '../../../../assets/icons';
// Utils
import { colors, pixel, hp, wp, font, WEEK_DAY_NAMES } from '../../../utils';
import CommonHeaderDelivery from './CommonHeaderDelivery';
// router
import { navigate } from '../../../navigation/RouterServices';
// redux
import { useSelector } from 'react-redux';
// Components
import PharmacyList from './PharmacyList';
import CartIsEmptyOrNot from '../../../components/CartIsEmptyOrNot';
import ProductSearch from '../CommonScreen/ProductSearch';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isBetween);

function PharmacyItem({ route }) {
  const { company } = route.params;
  const { t } = useTranslation();
  const { imageUrl, color, fullObject } = useSelector((store) => store.dashboardReducer);

  const getWeekDay = (weeksDayName) => {
    switch (weeksDayName) {
      case WEEK_DAY_NAMES.SATURDAY:
        return [6];
      case WEEK_DAY_NAMES.SUNDAY:
        return [0];
      case WEEK_DAY_NAMES.MONDAY_TO_FRIDAY:
        return [1, 2, 3, 4, 5];
    }
  };

  const availableTime = useMemo(() => {
    if (Array.isArray(company?.schedules) && company?.schedules?.length > 0) {
      return company?.schedules?.map((item) => [getWeekDay(item.day), item.start_time, item.end_time]).sort();
    }
    return [];
  }, [company]);

  const currentSchedule = useMemo(() => {
    const day = dayjs().day();
    const currentSchedules = availableTime
      ?.filter((schedule) => schedule?.[0]?.includes(day));

    const currentSchedule = currentSchedules
      ?.find((availableSchedule) => {
        const startSchedule = dayjs(availableSchedule[1], 'hh:mm a');
        const endSchedule = dayjs(availableSchedule[2], 'hh:mm a');
        return dayjs().isBetween(startSchedule, endSchedule, 'minute');
      });
    return currentSchedule;
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ImageBackground
        source={imageUrl}
        style={{ height: hp(186), justifyContent: 'flex-end', paddingBottom: 20 }}
        resizeMode="stretch"
      >
        <CommonHeader
          title={company?.name}
          onIconTap={() => {
            navigate('Cart');
          }}
          centerTitleColor={{ color: fullObject?.titleColor }}
          subDescStyle={{ color: fullObject?.titleColor }}
          backIconColor={fullObject?.titleColor}
          rightIcon={
            fullObject.type === 4 || fullObject.type === 0 || fullObject.type === 1 ? (
              <CartIsEmptyOrNot />
            ) : (
              false
            )
          }
        />
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <Image
            source={
              Array.isArray(company?.photo) && company?.photo[0]?.url
                ? { uri: company?.photo[0]?.url }
                : Logo
            }
            style={styles.logo}
          />
        </View>
      </ImageBackground>
      <CommonHeaderDelivery
        firstIcon={'clock-outline'}
        secondIcon={company?.type !== 7 && company?.type !== 3 && <DeliveryIcon />}
        thirdIcon={'information-outline'}
        time={
          currentSchedule
            ? `${currentSchedule[1]} - ${currentSchedule[2]}`
            : ''
        }
        totalTime={'30-45 Min'}
      />
      <ProductSearch
        placeholder={t('search')}
        searchIconColor={color}
        searchBoxStyle={{ marginHorizontal: 20, height: 40, marginTop: 10 }}
        searchTextStyle={{ ...font(400, 16, colors.descriptionColor) }}
        company={company?.id}
      />

      <PharmacyList company={company} />
    </View>
  );
}
export default PharmacyItem;
const styles = StyleSheet.create({
  logo: {
    width: wp(70),
    height: hp(70),
    resizeMode: 'contain',
  },
  backGroundImage: {
    height: hp(186), // the image height
    // width: '100%',
  },
  iconStyle: {
    width: pixel(32),
    height: hp(32),
    borderRadius: 24,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
  },
});
