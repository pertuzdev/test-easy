import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { PrimaryButton } from '../../../../components';
import useApi from '../../../../services/ScreenAPI/useApi';
import { colors, hp, wp, font } from '../../../../utils';
import { useSelector } from 'react-redux';
import { ProductsPlaceholder } from '../../../../components/Loders/ItemPlaceholder';
import NoDefaultAddress from '../../CommonScreen/NoDefaultAddress';

function CategoryList({ selectedCategory, companyId, setSelectedCategory }) {
  const { color } = useSelector((store) => store.dashboardReducer);
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [firstLoading, setFirstLoading] = useState(true);
  const {
    data: pharmacies,
    error,
    loading,
    total,
  } = useApi(`companies/${companyId}/categories?page=${page}&per_page=4`);
  useEffect(() => {
    if (pharmacies) {
      setData([...data, ...pharmacies]);
    }
    if (!loading) {
      setFirstLoading(false);
    }
  }, [pharmacies]);

  function loadMore() {
    if (data.length < total && !loading) {setPage(page + 1);}
  }
  const renderItem1 = ({ item }) => {
    return (
      <PrimaryButton
        title={item.name}
        buttonStyles={[
          styles.buttonStyles,
          selectedCategory === item.id && {
            backgroundColor: color,
            borderColor: colors.categoryColor,
          },
        ]}
        textStyles={[styles.textStyles, selectedCategory === item.id && styles.selectedButtonText]}
        onPress={() => setSelectedCategory(item.id)}
      />
    );
  };

  return (
    <>
      {error === 'NDF010' ? (
        <NoDefaultAddress />
      ) : (
        <View>
          <FlatList
            data={data}
            renderItem={renderItem1}
            keyExtractor={(item) => item.id}
            onEndReached={loadMore}
            onEndReachedThreshold={0.2}
            horizontal
            contentContainerStyle={{ gap: 15, marginLeft: 20, marginVertical: 20, paddingRight: 40 }}
            showsHorizontalScrollIndicator={false}
            ListFooterComponent={() => {
              if (!loading) {return null;}
              return (
                <View style={{ overflow: 'hidden' }}>
                  <ProductsPlaceholder />
                </View>
              );
            }}
          />
        </View>
      )}
    </>
  );
}

export default CategoryList;
const styles = StyleSheet.create({
  buttonStyles: {
    backgroundColor: colors.boxColor,
    borderColor: colors.boxColor,
    borderRadius: 16,
    height: hp(40),
    width: wp(120),
    paddingHorizontal: 3,
  },
  textStyles: {
    ...font(400, 12, colors.selectedTextColor),
  },

  selectedButtonText: {
    color: colors.whiteColor,
  },
});
