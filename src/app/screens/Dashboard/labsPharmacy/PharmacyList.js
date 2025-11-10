import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { CartItem, EmptyList } from '../../../components';
import CategoryList from './Component/CategoryList';
import useApi from '../../../services/ScreenAPI/useApi';
import { ItemPlaceholder } from '../../../components/Loders/ItemPlaceholder';
import { colors } from '../../../utils';
import { useTranslation } from 'react-i18next';
import NoDefaultAddress from '../CommonScreen/NoDefaultAddress';

function PharmacyList({ company }) {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [urlPath, setUrlPath] = useState(
    `companies/${company?.id}/products?page=${page}&per_page=10`
  );
  const { error, data: products, loading, total } = useApi(urlPath);
  const [firstLoading, setFirstLoading] = useState(true);

  useEffect(() => {
    if (products) {
      const objArray = [...data, ...products];
      let uniqueObjArray = [...new Map(objArray.map((item) => [item.id, item])).values()];
      setData(uniqueObjArray);
    }
    if (!loading) {
      setFirstLoading(false);
    }
  }, [products]);

  //If you will click on perticular category id
  useEffect(() => {
    setData([]);
    if (selectedCategory !== null) {
      setUrlPath(
        `companies/${company?.id}/categories/${selectedCategory}/products?page=${page}&per_page=10`
      );
      if (page !== 1) {setPage(1);}
    }
  }, [selectedCategory]);

  //if you will load page
  useEffect(() => {
    if (selectedCategory !== null) {
      setUrlPath(
        `companies/${company?.id}/categories/${selectedCategory}/products?page=${page}&per_page=10`
      );
    } else {
      setUrlPath(`companies/${company?.id}/products?page=${page}&per_page=10`);
    }
  }, [page]);

  function loadMore() {
    if (data.length < total) {setPage(page + 1);}
  }

  const renderPharmacyList = () => {
    if (error === 'NDF010') {
      return <NoDefaultAddress />;
    } else if (data && data.length > 0) {
      return (
        <FlatList
          data={data ? data : []}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            justifyContent: 'space-between',
            paddingBottom: 100,
          }}
          style={{ gap: 10 }}
          numColumns={2}
          columnWrapperStyle={styles.flatListStyleColumn}
          onEndReached={loadMore}
          renderItem={({ item }) => {
            return <CartItem item={item} />;
          }}
          ListFooterComponent={() => {
            if (!loading) {return null;}
            return (
              <View style={{ overflow: 'hidden', alignItems: 'center' }}>
                <ActivityIndicator color={colors.primaryColor1} />
              </View>
            );
          }}
        />
      );
    } else {
      return (
        <View>
          {loading ? (
            <>
              <View style={styles.item_placeholder}>
                <ItemPlaceholder />
                <ItemPlaceholder />
              </View>
              <View style={styles.item_placeholder}>
                <ItemPlaceholder />
                <ItemPlaceholder />
              </View>
            </>
          ) : (
            <View style={styles.emptyListStyle}>
              <EmptyList title={t('Pharmacy.no_Data')} />
            </View>
          )}
        </View>
      );
    }
  };

  return (
    <>
      <CategoryList
        setSelectedCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
        companyId={company?.id}
      />
      {renderPharmacyList()}
    </>
  );
}
export default PharmacyList;
const styles = StyleSheet.create({
  flatListStyleColumn: {
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  emptyListStyle: { width: '100%', height: '60%' },
  no_item: {
    paddingVertical: 20,
    textAlign: 'center',
    width: '100%',
    color: colors.descriptionColor,
  },
  item_placeholder: {
    flexDirection: 'row',
    overflow: 'hidden',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },
  product_placeholder: { padding: 20, overflow: 'hidden' },
});
