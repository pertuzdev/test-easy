import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Utils
import { colors, wp, hp, font, dimens, pixel } from '../../../utils';
// Componets
import CommonHeader from '../../../components/CommonHeader';
import CommonSearchField from '../../../components/CommonSearchField';
import VerticalDoctorList from './SpecialistComponent/VerticalDoctorList';

// redux
import { useSelector } from 'react-redux';
// api
import {
  getDoctorListUsingSpecialistId,
  getSpecialistDetails,
} from '../../../services/ScreenAPI/SpecialistAPI';
import MedicalSpecialty from '../../../model/MedicalSpecialty';
import { EmptyList, HorizontalFlatlist } from '../../../components';
import GenericModal from '../../../components/GenericModal';
import {
  CardioLogist,
  Dermatologist,
  Ginecologist,
  InternalMedica,
  OtherIcon,
  Pediatria,
} from '../../../../assets/image';
import { Image } from 'react-native';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function SpecialistStart(props) {
  const { token } = useSelector((store) => store.loginSignupReducer);
  const { fullObject } = useSelector((store) => store.dashboardReducer);
  const { t } = useTranslation();

  const [data, setData] = useState([]);
  const [searchData, setSearchData] = useState([]);
  const [idSpecialist, setIdSpecialist] = useState(null);
  const [displayListData, setDisplayListData] = useState([]);
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [doctorList, setDoctorList] = useState([]);
  const [searchDoctorList, setSearchDoctorList] = useState([]);
  const [searchPage, setSearchPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [searchedTerm, setSearchedTerm] = useState('');

  const renderDoctorList = useMemo(() => searchDoctorList, [searchDoctorList]);

  const specialistCategory = [
    {
      id: 39,
      name: 'Medicina interna',
      icon: InternalMedica,
    },
    {
      id: 27,
      name: 'Ginecología y Obstetricia',
      icon: Ginecologist,
    },
    {
      id: 18,
      name: 'Dermatología',
      icon: Dermatologist,
    },
    {
      id: 58,
      name: 'Pediatría',
      icon: Pediatria,
    },
    {
      id: 4,
      name: 'Cardiología',
      icon: CardioLogist,
    },
  ];

  function createSpecialistCategory() {
    try {
      const array = specialistCategory.map(
        (item) => new MedicalSpecialty(item.id, item.name, item.icon, item)
      );
      const newArray = [
        ...array.slice(0, 5),
        new MedicalSpecialty(1233447979379, 'Otros', '', { imageUrl: OtherIcon }),
      ];
      setDisplayListData(newArray);
    } catch (error) {
      firebase.crashlytics().log('createSpecialistCategory() error');
      firebase.crashlytics().recordError(error);
    }
  }

  useEffect(() => {
    GetSpecialistStart();
    createSpecialistCategory();
  }, []);

  useEffect(() => {
    total === 0 && setSearchPage(1);
    !searchDoctorList.length && getDoctorList();
  }, []);

  const GetSpecialistStart = async () => {
    try {
      const response = await getSpecialistDetails({ token });
      if (response?.data?.data) {
        const medicalSpecialties = response.data.data.map(
          (item) => new MedicalSpecialty(item.id, item.name, item.icon, item)
        );
        setData(medicalSpecialties);
        setSearchData(medicalSpecialties);
      }
    } catch (error) {
      console.error('Failed to get data in SpecialistStart', error);
      firebase.crashlytics().log('Failed to get data in SpecialistStart error');
      firebase.crashlytics().recordError(error);
    }
  };

  const getDoctorList = useCallback(
    async (idSpecialist) => {
      try {
        setLoading(true);
        const response = await getDoctorListUsingSpecialistId({
          token,
          page: searchPage,
          ...(idSpecialist && { id: idSpecialist }),
        });
        if (response?.data?.data) {
          let resolvedData = [
            ...new Map(
              idSpecialist
                ? [...response.data.data].map((item) => [item.id, item])
                : [...doctorList, ...response.data.data].map((item) => [item.id, item])
            ).values(),
          ];

          resolvedData = searchedTerm
            ? resolvedData.filter(
                (doctor) =>
                  doctor.first_name.toLowerCase().includes(searchedTerm.toLowerCase()) ||
                  doctor.last_name.toLowerCase().includes(searchedTerm.toLowerCase()) ||
                  doctor.full_name.toLowerCase().includes(searchedTerm.toLowerCase())
              )
            : resolvedData;

          setDoctorList(resolvedData);
          setSearchDoctorList(resolvedData);
          total === 0 && setTotal(response.data.meta.total);
        }
      } catch (error) {
        console.error('Failed to get data in VerticalDoctorList', error);
        firebase.crashlytics().log('Failed to get data in VerticalDoctorList');
        firebase.crashlytics().recordError(error);
      } finally {
        setLoading(false);
        setSearchPage(searchPage + 1);
        setIdSpecialist(idSpecialist);
      }
    },
    [searchPage, searchedTerm]
  );

  async function loadMoreSearch() {
    if (searchDoctorList.length < total && searchDoctorList.length > 0) {
      await getDoctorList();
    }
  }

  const SpecialtyItem = ({ item }) => (
    <TouchableOpacity
      onPress={async () => {
        const selectSpecelist = [...displayListData];
        if (!selectSpecelist.includes(item)) {
          selectSpecelist[selectSpecelist.length - 2] = item;
          setDisplayListData(selectSpecelist);
        }
        await getDoctorList(item?.data?.name);
        setModal(false);
      }}
      style={styles.specialtyItemContainer}
    >
      <View style={styles.specility1}>
        <Image source={OtherIcon} style={styles.specilityImage} />
      </View>
      <Text style={styles.specilityText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader title={fullObject?.title} />
      <GenericModal isVisible={modal} onClose={() => setModal(false)}>
        <Text style={styles.modelTitleText}>{fullObject?.title}</Text>
        <CommonSearchField
          inputStyles={styles.searchInput}
          placeholder={t('doctor.search_placeholder')}
          iconBackgroundColor={colors.primaryColor1}
          searchIconColor={colors.whiteColor}
          containerStyle={styles.searchContainer}
          onChangeText={(searchTerm) => {
            const filteredList = data.filter((item) =>
              item.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setSearchedTerm(searchTerm);
            setSearchData(filteredList);
          }}
        />
        <FlatList
          renderItem={SpecialtyItem}
          data={searchData}
          onEndReachedThreshold={0.2}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={<EmptyList title="No se encontró doctora" />}
        />
      </GenericModal>

      <CommonSearchField
        inputStyles={styles.searchInput}
        placeholder={fullObject?.searchPlaceholders}
        iconBackgroundColor={colors.mainColor}
        searchIconColor={colors.black}
        // containerStyle={styles.searchContainer}
        onChangeText={(searchTerm) => {
          !searchTerm.length && getDoctorList();
          const filteredList = doctorList.filter(
            (doctor) =>
              doctor.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              doctor.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              doctor.full_name.toLowerCase().includes(searchTerm.toLowerCase())
          );
          setSearchedTerm(searchTerm);
          setSearchDoctorList(filteredList);
        }}
      />
      <HorizontalFlatlist
        data={displayListData}
        flatListContainer={styles.horizontalListContainer}
        containerStyle={styles.containerBoxStyle}
        valueTextStyle={styles.valueTextStyle}
        idSelect={idSpecialist}
        onPress={(item) => {
          if (item?.id === 1233447979379) {
            setModal(true);
          } else {
            getDoctorList(item?.data?.name);
          }
        }}
      />
      <View style={styles.verticalDoctorListContainer}>
        <VerticalDoctorList
          loading={loading}
          doctorList={renderDoctorList}
          loadMore={!loading && loadMoreSearch}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backgroundColor,
    flex: 1,
    paddingTop: hp(40),
  },
  specialtyItemContainer: {
    width: dimens.width - wp(30),
    marginVertical: hp(5),
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#C9C9C9',
    paddingVertical: 5,
    borderBottomWidth: 1,
  },
  specility1: {
    height: pixel(45),
    width: pixel(45),
    borderRadius: pixel(45),
  },
  specilityImage: {
    height: pixel(45),
    width: pixel(45),
    borderRadius: pixel(45),
  },
  specilityText: {
    ...font(400, 15),
    marginLeft: wp(5),
  },
  modelTitleText: {
    ...font(600, 16),
    textAlign: 'center',
    marginVertical: hp(20),
  },
  searchInput: {
    ...font(400, 14, colors.descriptionColor),
  },
  searchContainer: {
    borderWidth: 1,
  },
  horizontalListContainer: {
    marginHorizontal: 20,
    marginTop: 20,
    gap: 5,
    marginBottom: -10,
    paddingRight: 50,
  },
  containerBoxStyle: {
    width: wp(70),
    alignItems: 'center',
  },
  valueTextStyle: {
    ...font(600, 10, colors.descriptionColor),
    textAlign: 'center',
    marginTop: 5,
  },
  verticalDoctorListContainer: {
    marginHorizontal: 20,
    flex: 1,
    paddingTop: 15,
  },
});

export default SpecialistStart;
