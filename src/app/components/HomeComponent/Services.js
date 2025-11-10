import { StyleSheet, Text, View, TouchableOpacity, ImageBackground, FlatList } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Animated from 'react-native-reanimated';

import { colors, font, hp, wp, PremiumPlanData } from '../../utils';

import {
  Coupons,
  PersonalHealth,
  ImagenologiaHeader,
  PharmacyHeader,
  LabHeader,
  OdontologiaHeader,
  WellnessHeader,
  HomeHeaderBackground,
  ConsultasMedicas1,
  ConsultasPediatricas1,
  ConsultasPsicologicas1,
} from '../../../assets/image';

import { ArrowRight, Cancel } from '../../../assets/icons';
import { navigate } from '../../navigation/RouterServices';
import { setColor, setFullObject, setImageURl } from '../../redux/Dashboard/DashboardSlice';
import { useDispatch, useSelector } from 'react-redux';
import showAlert from '../ErrorPages/CommingSoom';
import { CuponesOrderConfirmationLottie, OdontologiaLoadingLottie } from '../../../assets';
import WalkThrough from '../WalkThrough';
import ImageServiceBtn from './ServicesComponent/ImageServiceBtn';

const screenMappings = {
  ConsultasMedicas1: { color: colors.greenBox, imageUrl: ConsultasMedicas1 },
  ConsultasMedicas2: { color: colors.lavanda, imageUrl: ConsultasPsicologicas1 },
  ConsultasMedicas3: { color: colors.blueLight, imageUrl: ConsultasPediatricas1 },
  Pharmacy: { color: colors.categoryColor, imageUrl: PharmacyHeader },
  LaboratoriesStart: { color: colors.labColor, imageUrl: LabHeader },
  ClinicasStart: { color: colors.clinicasMainColor, imageUrl: ImagenologiaHeader },
  PhysiotherapyStart: { color: colors.categoryColor, imageUrl: PharmacyHeader },
  OdontologyStart: { color: colors.blueColor, imageUrl: OdontologiaHeader },
  WellnessStart: { color: colors.wellnesColor, imageUrl: WellnessHeader },
  ImagenologiaStart: {
    color: colors.clinicasMainColor,
    imageUrl: ImagenologiaHeader,
  },
  SpecialistStart: {
    color: colors.mainColor,
    imageUrl: HomeHeaderBackground,
  },
};

const Services = () => {
  const [isVertical, setIsVertical] = useState({ direction: true, count: 0 });
  const { showWalkThrough, currentStep, steps } = useSelector((store) => store.WalkTroughReducer);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const data = PremiumPlanData();
  const [clinicPositionX, setClinicPositionX] = useState(0);
  const [dentPositionX, setDentPositionX] = useState(0);

  function onClickButton(item) {
    if (item.key === '12') {
      showAlert('Muy pronto...', '');
      return;
    }
    const mapping = screenMappings[item.screenName];
    if (mapping) {
      const { color, imageUrl } = mapping;
      dispatch(setColor(color));
      dispatch(setImageURl(imageUrl));
      dispatch(setFullObject(item));
      navigate(item.screen, item);
    } else {
      navigate(item.screen, item);
    }
  }

  const scrollServicesRef = useRef(null);

  const scrollHorizontalToComponent = (xPosition) => {
    scrollServicesRef.current?.scrollTo({
      x: xPosition,
      animated: true,
    });
  };

  const handleLayout = (event, setPosition) => {
    const { x } = event.nativeEvent.layout;
    setPosition(x);
  };

  useEffect(() => {
    if (currentStep?.id === 11) {
      scrollHorizontalToComponent(clinicPositionX);
    }
    if (currentStep?.id === 14) {
      scrollHorizontalToComponent(dentPositionX);
    }
  }, [currentStep]);

  const Extras = [
    {
      key: '1',
      text: 'Cupones',
      imageBackground: Coupons,
      navigateTo: 'Coupons',
      color: colors.primaryColor,
      flag: true,
      titleColor: colors.primaryColor1,
      type: 8,
      imageSource: null,
      searchPlaceholders: 'Busca lo que necesitas…',
      title: 'Cupones',
      lottieFile: CuponesOrderConfirmationLottie,
      loadingLottie: OdontologiaLoadingLottie,
    },
    {
      key: '2',
      text: 'Asistente de salud personal',
      imageBackground: PersonalHealth,
      flag: false,
    },
  ];

  const getImageCardButton = (item, onClickButton) => {
    switch (item.key) {
      case '4':
        return (
          <WalkThrough
            key={item.key}
            data={steps?.[8]}>
            <ImageServiceBtn item={item} onClickButton={onClickButton} />
          </WalkThrough>
        );
      case '5':
        return (
          <WalkThrough
            key={item.key}
            data={steps?.[9]}>
            <ImageServiceBtn item={item} onClickButton={onClickButton} />
          </WalkThrough>
        );
      case '6':
        return (
          <WalkThrough
            key={item.key}
            data={steps?.[10]}>
            <ImageServiceBtn item={item} onClickButton={onClickButton} />
          </WalkThrough>
        );
      case '7':
        return (
          <View
            key={item.key}
            onLayout={(event) => handleLayout(event, setClinicPositionX)}>
            <WalkThrough

              data={steps?.[11]}>
              <ImageServiceBtn item={item} onClickButton={onClickButton} />
            </WalkThrough>
          </View>
        );
      case '8':
        return (
          <WalkThrough
            key={item.key}
            data={steps?.[12]}>
            <ImageServiceBtn item={item} onClickButton={onClickButton} />
          </WalkThrough>
        );
      case '9':
        return (
          <WalkThrough
            key={item.key}
            data={steps?.[13]}>
            <ImageServiceBtn item={item} onClickButton={onClickButton} />
          </WalkThrough>
        );
      case '10':
        return (
          <WalkThrough
            key={item.key}
            data={steps?.[14]}>
            <ImageServiceBtn item={item} onClickButton={onClickButton} />
          </WalkThrough>
        );
      case '13':
        return (
          <View
            key={item.key}
            onLayout={(event) => handleLayout(event, setDentPositionX)}>
            <WalkThrough
              data={steps?.[15]}>
              <ImageServiceBtn item={item} onClickButton={onClickButton} />
            </WalkThrough>
          </View>
        );
      default:
        return (
          <ImageServiceBtn
            key={item.key}
            item={item}
            onClickButton={onClickButton} />
        );
    }
  };

  return (
    <View>
      <WalkThrough
        data={steps?.[7]}>
        <View style={styles.serviceContainer}>
          <Text style={{ ...font(600, 14, colors.primaryColor1), paddingLeft: wp(17) }}>
            {t('dashboard.services_EasyMd')}
          </Text>
          <TouchableOpacity
            style={styles.heading}
            onPress={() => {
              if (isVertical.direction) {
                setIsVertical({ direction: false, count: 3 });
              } else {
                setIsVertical({ direction: true, count: 0 });
              }
            }}
          >
            {isVertical.direction ? (
              <Text style={{ ...font(600, 14, colors.descriptionColor) }}>{t('dashboard.see_all')}</Text>
            ) : (
              <Text style={{ ...font(600, 14, colors.descriptionColor) }}>{t('dashboard.see_less')}</Text>
            )}

            {isVertical.direction ? <ArrowRight height={10} width={10} /> : <Cancel />}
          </TouchableOpacity>
        </View>

        {(currentStep?.id <= 8) && (
          <Animated.ScrollView
            horizontal={true}
            contentContainerStyle={{ paddingRight: isVertical.direction ? 30 : 0, paddingLeft: 20 }}
            showsHorizontalScrollIndicator={false}
          >
            {data.slice(0, 3).map((item) => (
              getImageCardButton(item, onClickButton)
            ))}
          </Animated.ScrollView>
        )}
      </WalkThrough>
      {(currentStep?.id > 8) && (
        <Animated.ScrollView
          horizontal={isVertical.direction}
          ref={scrollServicesRef}
          contentContainerStyle={{
            paddingRight: isVertical.direction ? 30 : 0,
            paddingLeft: 20,
            visibility: currentStep?.id > 10,
          }}
          showsHorizontalScrollIndicator={false}
        >
          {data.map((item) => (
            getImageCardButton(item, onClickButton)
          ))}
        </Animated.ScrollView>
      )}
      {!showWalkThrough && (
        <FlatList
          horizontal={isVertical.direction}
          scrollEnabled={isVertical.direction}
          key={isVertical.count}
          data={data}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          numColumns={isVertical.count}
          contentContainerStyle={{ paddingRight: isVertical.direction ? 30 : 0 }}
          style={{ paddingLeft: 20 }}
          renderItem={({ item }) => (
            getImageCardButton(item, onClickButton)
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  serviceContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 10,
    paddingRight: 20,
  },
  bgImage: {
    marginHorizontal: 7.5,
    marginVertical: 7.5,
    height: hp(100),
    flex: 1,
    backgroundColor: colors.backgroundColor,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0.5 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 5,
  },
  imageStyle: {
    flex: 1,
    paddingLeft: 7.5,
    paddingRight: 3,
    paddingVertical: 5,
    justifyContent: 'flex-end',
    paddingBottom: 10,
  },
});

export default Services;
