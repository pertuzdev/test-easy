import { ActivityIndicator, FlatList, View } from 'react-native';
import React, { useEffect, useState } from 'react';
// Uitls
import { colors, wp } from '../../../utils';
// Components
import { CartItem, EmptyList } from '../../../components';

import useApi from '../../../services/ScreenAPI/useApi';
import { useTranslation } from 'react-i18next';
import NoDefaultAddress from '../CommonScreen/NoDefaultAddress';

function CouponProductList({ companyIdSelect, page, setPage }) {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(loading);
  const [couponsData, setCouponsData] = useState([]);
  const [url, setUrl] = useState('search/products?type=8');
  const {
    data: couponProduct,
    error,
    loading: couponLoading,
    total,
  } = useApi(url, true, false);

  useEffect(() => {
    if (companyIdSelect !== null)
      {setUrl(`companies/${companyIdSelect}/products?page=${page}&per_page=10`);}
    if (page === 1 && couponLoading) {setLoading(true);}
    if (page > 1) {
      const objArray = [...couponsData, ...couponProduct];
      let uniqueObjArray = [...new Map(objArray.map((item) => [item.id, item])).values()];
      setCouponsData(uniqueObjArray);
    } else if (page === 1) {
      let uniqueObjArray = [...new Map(couponProduct.map((item) => [item.id, item])).values()];
      setCouponsData(uniqueObjArray);
    }
    if (!couponLoading) {setLoading(false);}
  }, [couponLoading, companyIdSelect, page]);

  function loadMore() {
    if (couponsData.length < total) {setPage(page + 1);}
  }

  const renderCoupons = () => {
    if (error === 'NDF010') {
      return <NoDefaultAddress />;
    } else if (Array.isArray(couponsData) && couponsData?.length > 0) {
      return <FlatList
        data={couponsData}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{ paddingBottom: 40 }}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          padding: 10,
          paddingHorizontal: wp(24),
        }}
        onEndReached={loadMore}
        renderItem={({ item }) => {
          return <CartItem item={item} buttonName={t('coupons.more_info')} />;
        }}
        ListFooterComponent={() => {
          if (!couponLoading) {return null;}
          return (
            <View style={{ overflow: 'hidden', alignItems: 'center' }}>
              <ActivityIndicator color={colors.primaryColor1} />
            </View>
          );
        }}
      />;
    } else {
      return <EmptyList title={t('coupons.empty_list')} />;
    }
  };

  return loading ? (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator color={loading} size={'large'} />
    </View>
  ) : (renderCoupons());
}

export default CouponProductList;
