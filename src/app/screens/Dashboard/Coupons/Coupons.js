import { SafeAreaView, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
// Uitls
import { colors, hp, wp, font } from '../../../utils';
// Components
import { CommonHeader, HorizontalFlatlist } from '../../../components';
import ProductSearch from '../CommonScreen/ProductSearch';
import { useSelector } from 'react-redux';
import useApi from '../../../services/ScreenAPI/useApi';
import MedicalSpecialty from '../../../model/MedicalSpecialty';
import { useTranslation } from 'react-i18next';
import CartIsEmptyOrNot from '../../../components/CartIsEmptyOrNot';
import { navigate } from '../../../navigation/RouterServices';
import CouponProductList from './CouponProductList';

export default function Coupons({}) {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [companyIdSelect, setCompanyIdSelect] = useState(null);
  const [displayListData, setDisplayListData] = useState([]);

  const { fullObject } = useSelector((store) => store.dashboardReducer);

  // Temporary Data

  const {
    data: pharmacies,
    error,
    loading,
    total,
  } = useApi(`companies?type=${fullObject?.type}`, true, false);
  useEffect(() => {
    const medicalSpecialties = pharmacies.map(
      (item) =>
        new MedicalSpecialty(item.id, item.name, item.photo.length > 0 ? item.photo[0] : null, item)
    );
    setDisplayListData(medicalSpecialties);
  }, [loading]);

  return (
    <SafeAreaView
      style={{ flex: 1, paddingVertical: hp(40), backgroundColor: colors.backgroundColor }}
    >
      <CommonHeader
        title={t('coupons.heading')}
        onIconTap={() => {
          navigate('Cart');
        }}
        rightIcon={
          <CartIsEmptyOrNot
            iconBoxStyle={{
              borderWidth: 1,
              borderColor: colors.primaryColor,
            }}
          />
        }
      />
      <ProductSearch
        placeholder={'Busca lo que necesitas…'}
        searchIconColor={colors.primaryColor}
        searchBoxStyle={styles.searchBoxStyle}
        searchTextStyle={{ ...font(400, 16, colors.descriptionColor) }}
        type={fullObject?.type}
      />
      <CouponProductList companyIdSelect={companyIdSelect} page={page} setPage={setPage} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchBoxStyle: {
    marginHorizontal: 20,
    height: hp(40),
    marginTop: 10,
    backgroundColor: colors.boxColor,
  },
  horizontalListContainer: {
    marginHorizontal: 25,
    marginVertical: 10,
    marginTop: 20,
    gap: 15,
    paddingRight: 50,
  },
  containerBoxStyle: {
    width: wp(70),
    alignItems: 'center',
  },
  valueTextStyle: { fontSize: 10, marginTop: 10, textAlign: 'center', fontWeight: '600' },
});
