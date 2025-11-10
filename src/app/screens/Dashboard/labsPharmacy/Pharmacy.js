import React, { useEffect, useMemo, useState } from 'react';
import { View, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { useTranslation } from 'react-i18next';
// redux
import { useDispatch, useSelector } from 'react-redux';
import { setSelectCompany } from '../../../redux/Dashboard/DashboardSlice';
// utils
import { hp, font, colors, COMPANY_TYPE, WEEK_DAY_NAMES } from '../../../utils';
// Components
import CompanyItemPlaceholder from '../../../components/Loders/CompanyItemPlaceholder';
import TypesCategory from './Component/TypesCategory';
import { EmptyList, LocationCommonBox, CommonHeader } from '../../../components';
import NoDefaultAddress from '../CommonScreen/NoDefaultAddress';
// Assets
import { LocationIcon, TickIcon } from '../../../../assets/icons';
// router
import { navigate } from '../../../navigation/RouterServices';
// Api
import useApi from '../../../services/ScreenAPI/useApi';
import CartIsEmptyOrNot from '../../../components/CartIsEmptyOrNot';
import ProductSearch from '../CommonScreen/ProductSearch';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isBetween);

function Pharmacy() {
  const dispatch = useDispatch();
  const { color, fullObject } = useSelector((store) => store.dashboardReducer);
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [firstLoading, setFirstLoading] = useState(true);
  const [typeValue, setTypeValue] = useState(fullObject?.type);

  const {
    error,
    data: pharmacies,
    loading,
    total,
  } = useApi(`companies?type=${typeValue}&page=${page}&per_page=10`);

  const resolvedData = useMemo(() => {
    if (error === 'NDF010') {
      setFirstLoading(false);
      return [];
    }
    if (pharmacies && pharmacies?.length > 0 && data?.length > 0) {
      const objArray = [...data, ...pharmacies];
      setFirstLoading(false);
      return [...new Map(objArray.map((item) => [item.id, item])).values()];
    }
    if (Array.isArray(pharmacies) && pharmacies?.length > 0 && page === 1) {
      setFirstLoading(true);
      return [...new Map(pharmacies.map((item) => [item.id, item])).values()];
    }
    return [];
  }, [typeValue, data, pharmacies]);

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
    if (Array.isArray(pharmacies) && pharmacies.length > 0) {
      const objArray = [...data, ...pharmacies];
      return new Map(
        objArray.map((item) => [
          item.id,
          item.schedules.map((item) => [getWeekDay(item.day), item.start_time, item.end_time]).sort(),
        ])
      );
    }
    return [];
  }, [typeValue, data, pharmacies]);

  useEffect(() => {
    setData(resolvedData);
    if (!loading) {
      setFirstLoading(false);
    }
  }, [loading]);

  function loadMore() {
    if (Array.isArray(pharmacies) && pharmacies.length < total) {
      setPage(page + 1);
    }
  }

  const getAvailableSchedule = (item) => {
    const day = dayjs().day();
    const currentSchedules = availableTime
      .get(item?.id)
      ?.filter((schedule) => schedule?.[0]?.includes(day));

    const currentSchedule = currentSchedules
      ?.find((availableSchedule) => {
        const startSchedule = dayjs(availableSchedule[1], 'hh:mm a');
        const endSchedule = dayjs(availableSchedule[2], 'hh:mm a');
        return dayjs().isBetween(startSchedule, endSchedule, 'minute');
      });
    return currentSchedule;
  };

  const getTitleForLabel = (type = 0) => {
    switch (type) {
      case COMPANY_TYPE.PHARMACY:
        return t('Pharmacy.no_Data');
      case COMPANY_TYPE.LABORATORY:
        return t('Laboratory.no_Data');
      case COMPANY_TYPE.OPTIC:
        return t('optic.no_data');
      case COMPANY_TYPE.DENTAL_CLINIC:
        return t('dental_clinic.no_data');
      case COMPANY_TYPE.WELLNESS_PRODUCT:
        return t('wellness_product.no_data');
      case COMPANY_TYPE.WELLNESS_SERVICE:
        return t('wellness_service.no_data');
      case COMPANY_TYPE.PHYSIOTHERAPY:
        return t('physiotherapy.no_data');
      case COMPANY_TYPE.CLINICS:
        return t('clinics.no_data');
      case COMPANY_TYPE.COUPONS:
        return t('coupons.no_data');
    }
  };

  const renderPharmacies = () => {
    if (error === 'NDF010') {
      return (
        <NoDefaultAddress />
      );
    } else {
      return (
        <View style={styles.boxListStyle}>
          <FlatList
            onEndReached={loadMore}
            data={data}
            onEndReachedThreshold={0.2}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              !firstLoading && !loading && (
                <View style={{
                  height: 400,
                }}>
                  <EmptyList
                    title={getTitleForLabel(typeValue)}
                  />
                </View>
              )
            }
            renderItem={({ item }) => (
              <LocationCommonBox
                disabled={typeValue === 0 && Boolean(!getAvailableSchedule(item))}
                onTapBox={async () => {
                  dispatch(setSelectCompany(item));
                  navigate('PharmacyItem', { company: item });
                }}
                item={item}
                icon1={<LocationIcon />}
                icon2={<TickIcon />}
              />
            )}
            keyExtractor={(item) => item.id}
            ListFooterComponent={() => {
              if (!loading) {return null;}
              return <CompanyItemPlaceholder />;
            }}
          />
        </View>
      );
    }
  };

  return (
    <SafeAreaView style={{ backgroundColor: colors.whiteColor, flex: 1, paddingTop: hp(40) }}>
      <CommonHeader
        title={fullObject?.title}
        onIconTap={() => {
          navigate('Cart');
        }}
        rightIcon={
          // To do (In figma, for laboratories icon is not visible)
          fullObject?.type === 4 || fullObject?.type === 0 ? (
            <CartIsEmptyOrNot
              iconBoxStyle={{
                borderWidth: 1,
                borderColor: colors.primaryColor,
              }}
            />
          ) : (
            false
          )
        }
      />
      <ProductSearch
        placeholder={
          typeValue == 5 ? t('doctor.search_placeholder1') : fullObject?.searchPlaceholders
        }
        searchIconColor={color}
        searchBoxStyle={{ marginHorizontal: 20, height: 40, marginTop: 10 }}
        searchTextStyle={{ ...font(400, 16, colors.descriptionColor) }}
        type={parseInt(fullObject?.type)}
      />
      <TypesCategory
        navigateObject={fullObject}
        setTypeValue={setTypeValue}
        typeValue={typeValue}
        setData={setData}
        setFirstLoading={setFirstLoading}
      />
      {firstLoading ? (
        <CompanyItemPlaceholder />
      ) : renderPharmacies()}
    </SafeAreaView>
  );
}
export default Pharmacy;

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
  },
  banner: {
    height: hp(100),
    resizeMode: 'cover',
    width: '90%',
    marginVertical: 10,
    borderRadius: 10,
  },
  list: {
    alignItems: 'flex-start',
    paddingBottom: 100,
    gap: 12,
  },
  boxListStyle: { flex: 1, alignItems: 'center' },
});
