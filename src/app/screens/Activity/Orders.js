import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
// Components
import { CommonHeader, EmptyList } from '../../components';
import FullPageLoading from '../../components/Loders/FullPageLoading';
// utils
import { colors, hp, COMPANY_TYPE } from '../../utils';
// services
import useApi from '../../services/ScreenAPI/useApi';
// routes
import { navigate } from '../../navigation/RouterServices';
// assets
import dayjs from 'dayjs';
import { setOrderDetials } from '../../redux/OrderRedux/OrderSlice';
import { useIsFocused } from '@react-navigation/core';
import CompanyItemPlaceholder from '../../components/Loders/CompanyItemPlaceholder';
import BillBoxItem from './BillBoxItem';
import NoDefaultAddress from '../Dashboard/CommonScreen/NoDefaultAddress';

export default function Orders() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const isFocused_ = useIsFocused();
  const [orders, setOrders] = useState([]);
  const [firstLoading, setFirstLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [isFocused, setIsFocused] = useState(false);
  const {
    error,
    data: ordersVal,
    loading: orderLoading,
    total,
  } = useApi(`orders?email=${encodeURIComponent(userData?.email)}&page=${page}`, isFocused);

  function loadMore() {
    if (Array.isArray(orders) && orders.length < total) {
      setPage(page + 1);
    }
  }

  useEffect(() => {
    if (ordersVal && ordersVal?.length > 0) {
      const objArray = [...orders, ...ordersVal];
      let uniqueObjArray = [...new Map(objArray.map((item) => [item.id, item])).values()];
      setOrders(uniqueObjArray);
    }
    if (Array.isArray(ordersVal) && page === 1) {
      setFirstLoading(true);
      let uniqueObjArray = [...new Map(ordersVal.map((item) => [item.id, item])).values()];
      setOrders(uniqueObjArray);
    }
    if (!orderLoading) {
      setFirstLoading(false);
    }
  }, [orderLoading]);

  useEffect(() => {
    setIsFocused(!isFocused);
    setPage(1);
  }, [isFocused_]);

  const isProduct = (companyType) => {
    return [
      COMPANY_TYPE.PHARMACY,
      COMPANY_TYPE.WELLNESS_PRODUCT,
      COMPANY_TYPE.LABORATORY,
      COMPANY_TYPE.COUPONS,
    ].includes(companyType);
  };

  if (error === 'NDF010') {
    return (
      <NoDefaultAddress />
    );
  } else {
    return (
      <View style={{ backgroundColor: colors.whiteColor, flex: 1, paddingVertical: hp(40) }}>
        <CommonHeader title={t('activity.orders')} />
        <View style={{ padding: 17, flex: 1 }}>
          {firstLoading ? (
            <FullPageLoading size="12" />
          ) : (
            <FlatList
              showsVerticalScrollIndicator={false}
              data={orders}
              onEndReached={loadMore}
              onEndReachedThreshold={0.2}
              contentContainerStyle={{ gap: 15, paddingBottom: hp(100) }}
              refreshing={false}
              onRefresh={() => {
                setPage(1);
                setIsFocused(!isFocused);
              }}
              ListEmptyComponent={
                <View style={{ height: hp(600) }}>
                  <EmptyList title={t('activity.empty_list')} />
                </View>
              }
              renderItem={({ item }) => {
                return (
                  <BillBoxItem
                    dataObject={{
                      item: item,
                      categoryName: item?.company?.type_label,
                      appointmentDate: dayjs(item?.created_at).format('DD/MM/YY'),
                      shopName: item?.company?.name,
                      appointmentTime: dayjs(item?.created_at).format('H:mm A'),
                    }}
                    onRateTap={() => {
                      dispatch(setOrderDetials(item));
                      navigate('OrderRating', { rating: {} });
                    }}
                    onTap={() => {
                      if (item?.company?.type === COMPANY_TYPE.COUPONS) {
                        dispatch(setOrderDetials(item));
                        navigate('CouponOrderStatus');
                      }
                      if (isProduct(item?.company?.type)) {
                        dispatch(setOrderDetials(item));
                        navigate('Order');
                      } else {
                        dispatch(setOrderDetials(item));
                        navigate('OrderStatus');
                      }
                    }}
                  />
                );
              }}
              ListFooterComponent={() => {
                if (!orderLoading) {return null;}
                return <CompanyItemPlaceholder />;
              }}
            />
          )}
        </View>
      </View>
    );
  }
}
