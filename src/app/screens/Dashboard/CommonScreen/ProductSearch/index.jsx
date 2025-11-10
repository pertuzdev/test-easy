import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  View,
  ActivityIndicator,
  FlatList,
  Text,
  Pressable,
  BackHandler,
  TouchableOpacity,
} from 'react-native';
// components
import GenericModal from '../../../../components/GenericModal';
import CommonSearchField from '../../../../components/CommonSearchField';
import ProductDetailsBox from '../../../../components/detailBox/ProductDetailsBox';
import { EmptyList, PrimaryButton } from '../../../../components';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
// services
import useApi from '../../../../services/ScreenAPI/useApi';
// utils
import { colors, hp, font } from '../../../../utils';
// redux
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectItem } from '../../../../redux/Cart/CartSlice';
// routes
import { navigate } from '../../../../navigation/RouterServices';
import { SearchIcon } from '../../../../../assets/icons';
import { setIsVisibleModal, setSearchText } from '../../../../redux/Dashboard/DashboardSlice';
import { setIsVisible } from '../../../../redux/ProductSearch/ProductSearchSlice';
import { useFocusEffect } from '@react-navigation/native';
import { store } from '../../../../redux/store';
import { styles } from './ProductSearch.style';

function ProductSearch({
  type = null,
  company = null,
  type2 = null,
  searchBoxColor = colors.primaryColor,
  placeholder = 'Busca lo que necesitas…',
  searchIconColor = '#003970',
  searchBoxStyle = {},
  searchTextStyle = {},
  showSearch = true,
  defaultSearch = '',
}) {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { defaultAddress } = useSelector((store) => store.loginSignupReducer);
  const { isVisible } = useSelector((store) => store.ProductSearchReducer);
  const [oldSearchText, setOldSearchText] = useState('');
  const [searchTerm, setSearchTerm] = useState(defaultSearch);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [searchPage, setSearchPage] = useState(1);
  const [searchedData, setSearchedData] = useState([]);
  const [endpoint, setEndpoint] = useState('');

  useEffect(() => {
    const basePath = 'search/products?';
    if (typeof type === 'number' && !type2) {
      setEndpoint(() => `${basePath}&type=${type}`);
    } else if (typeof type === 'number' && typeof type2 === 'number') {
      setEndpoint(() => `${basePath}&type[]=${type}&type[]=${type2}`);
    } else if (typeof company === 'number') {
      setEndpoint(() => `${basePath}&company=${company}`);
    } else {
      setEndpoint(() => basePath);
    }
  }, []);

  const {
    data: searchedItems,
    error,
    loading: searchLoading,
    total: totalSearch,
    source,
  } = useApi(endpoint, isVisible);

  useEffect(() => {
    setEndpoint((prev) => {
      const [baseUrl, queryString] = prev.split('?');

      const params = queryString
        ? queryString
          .split('&')
          .filter(x => x !== '')
          .reduce((acc, param) => {
            const [key, value] = param.split('=');
            acc[key] = decodeURIComponent(value);
            return acc;
          }, {})
        : {};

      if (oldSearchText !== debouncedSearchTerm)
        {setSearchedData([]);}

      setOldSearchText(debouncedSearchTerm);

      params.search = debouncedSearchTerm;
      params.per_page = 15;
      params.page = searchPage;

      const newQueryString = Object.entries(params)
        .map(([key, value]) => {
          return `${key}=${encodeURIComponent(value)}`;
        })
        .join('&');

      return `${baseUrl}?${newQueryString}`;
    });
  }, [debouncedSearchTerm, searchPage]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchPage(1);
      setSearchTerm(debouncedSearchTerm);
      source?.cancel();
    }, 300);

    return () => clearTimeout(timer);
  }, [debouncedSearchTerm]);

  useEffect(() => {
    if (isVisible) {
      setDebouncedSearchTerm(defaultSearch);
    }
  }, [isVisible]);

  function search(str) {
    setSearchTerm(str);
  }

  function loadMoreSearch() {
    if (searchedData.length < totalSearch && !searchLoading && searchedItems.length > 0) {
      setSearchPage((prev) => prev + 1);
    }
  }

  useEffect(() => {
    if (searchedItems) {
      const objArray = [...searchedData, ...searchedItems];
      let uniqueObjArray = [...new Map(objArray.map((item) => [item.id, item])).values()];
      setSearchedData(uniqueObjArray);
    }
  }, [searchedItems]);

  useFocusEffect(
    React.useCallback(() => {
      const fetchData = async () => {
        const searchText = store.getState().dashboardReducer.searchText;
        const isVisibleModal = store.getState().dashboardReducer.isVisibleModal;
        if (isVisibleModal && searchText.trim() !== '') {
          setSearchPage(1);
          dispatch(setIsVisible(true));
          setSearchTerm(searchText);
          setSearchedData([]);
          source?.cancel();
        }
      };
      fetchData();

      return () => { };
    }, [])
  );

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        onClose();
        return true;
      };
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );
      return () => backHandler.remove();
    }, [])
  );

  useEffect(() => {
    setSearchPage(1);
    setSearchedData([]);
  }, [type, company]);

  const onClose = async () => {
    await Promise.all([
      dispatch(setIsVisibleModal(false)),
      dispatch(setSearchText('')),
      dispatch(setIsVisible(false)),
    ]);
    setSearchTerm('');
    setSearchedData([]);
    setSearchPage(1);
  };

  const renderListFooter = () => {
    if (!searchLoading) {return null;}
    return (
      <>
        <Text style={styles.searching}>{t('product_search.searching')}</Text>
        <View style={{ height: hp(80) }}>
          <ActivityIndicator color={colors.primaryColor} />
        </View>
      </>
    );
  };


  const renderItems = () => {
    if (error === 'NDF010') {
      return (
        <View style={styles.emptyBox}>
          <EmptyList title={t('address.register_address')} />
          <PrimaryButton
            title={t('primary_Button.go_to_address')}
            textStyles={{ ...font(400, 14) }}
            onPress={async () => {
              await onClose();
              navigate('Addresses');
            }}
          />
        </View>
      );
    } else {
      return (
        <>
          {!searchLoading && !searchedData?.length && searchTerm ? (
            <View style={styles.emptyBox}>
              <EmptyList title={t('dashboard.no_search_item')} />
            </View>
          ) : null}
          <FlatList
            data={searchedData}
            onEndReached={loadMoreSearch}
            onEndReachedThreshold={0.2}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <ProductDetailsBox
                dataObject={item}
                onTap={async () => {
                  await Promise.all([
                    dispatch(setIsVisibleModal(true)),
                    dispatch(setSearchText(searchTerm)),
                  ]);
                  if (item?.quantity === undefined) {
                    dispatch(setSelectItem({ ...item, quantity: 1 }));
                  } else {
                    dispatch(setSelectItem(item));
                  }
                  dispatch(setIsVisible(false));
                  navigate('ProductItem');
                }}
              />
            )}
            contentContainerStyle={{ gap: 20, paddingTop: 30 }}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="always"
            ListFooterComponent={renderListFooter()}
          />
        </>
      );
    }
  };

  return (
    <>
      {showSearch && (
        <View style={styles.container}>
          <Pressable style={[styles.searchBox, searchBoxStyle]} onPress={() => dispatch(setIsVisible(true))}>
            <Text style={[styles.searchTitle, searchTextStyle]}>{placeholder}</Text>
            <SearchIcon fill={searchIconColor} />
          </Pressable>
        </View>
      )}
      <GenericModal isVisible={isVisible} onClose={onClose} flex closeIconBgCol={searchBoxColor}>
        <View style={{ marginTop: hp(10) }}>
          <CommonSearchField
            inputStyles={{ ...font(400, 14, colors.descriptionColor) }}
            placeholder={placeholder}
            iconBackgroundColor={colors.primaryColor1}
            searchIconColor={colors.whiteColor}
            containerStyle={{ borderWidth: 1 }}
            onChangeText={search}
            defaultValue={defaultSearch}
          />
          {defaultAddress && (
            <TouchableOpacity
              style={[
                styles.containerAddress, {
                  backgroundColor: colors.wellnesColor,
                }]}
              onPress={async () => {
                await onClose();
                navigate('Addresses');
              }}>
              <View style={styles.houseLeftStyle}>
                <Ionicons name="location" size={14} color={colors.textInputColor} />
                <Text style={{ ...font(600, 14, colors.textInputColor) }}>{defaultAddress?.type}</Text>
              </View>
              <View style={styles.arrowRightStyle}>
                <Text style={{ ...font(600, 14, colors.textInputColor) }}>Cambiar</Text>
                <FontAwesome name="chevron-right" size={14} color={colors.textInputColor} />
              </View>
            </TouchableOpacity>
          )}
          {renderItems()}
        </View>
      </GenericModal>
    </>
  );
}

ProductSearch.propTypes = {
  type: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  company: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  type2: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  searchBoxColor: PropTypes.string,
  placeholder: PropTypes.string,
  searchIconColor: PropTypes.string,
  searchBoxStyle: PropTypes.object,
  searchTextStyle: PropTypes.object,
  showSearch: PropTypes.bool,
  defaultSearch: PropTypes.string,
};

export default ProductSearch;
