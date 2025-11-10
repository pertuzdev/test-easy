import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import { ScrollView } from 'react-native-virtualized-view';
// Components
import CommonHeader from '../CommonHeader';
// Assets
import { ErrorItem } from '../../../assets/image';
import { LocationIcon } from '../../../assets/icons';
// Utils
import { hp, pixel, font, colors, wp } from '../../utils';
import Map from '../GoogleMap/Map';
import { useSelector } from 'react-redux';
import CartIsEmptyOrNot from '../CartIsEmptyOrNot';
import { navigate } from '../../navigation/RouterServices';

export default function BusinessInfo({ imageSource, attendentFlag = true }) {
  const { selectCompany } = useSelector((store) => store.dashboardReducer);

  return (
    <View style={{ flex: 1, paddingTop: hp(45) }}>
      <CommonHeader
        onIconTap={() => {
          navigate('Cart');
        }}
        rightIcon={<CartIsEmptyOrNot />}
      />
      <View style={styles.headingContainer}>
        <View style={styles.imageContainer}>
          <Image source={imageSource ? imageSource : ErrorItem} style={styles.image} />
        </View>
        <View style={{ flexWrap: 'wrap', gap: 7 }}>
          <Text numberOfLines={2} style={{ ...font(600, 14, colors.primaryColor1) }}>
            {selectCompany?.name}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
            <LocationIcon />
            <Text
              numberOfLines={2}
              style={{ ...font(400, 14, colors.descriptionColor), width: '80%' }}
              ellipsizeMode="tail"
            >
              {selectCompany?.address}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.main} showsVerticalScrollIndicator={false}>
        <View style={styles.mapComtainer}>
          <Map
            propAdd={{
              latitude: selectCompany.latitude,
              longitude: selectCompany.longitude,
            }}
            isEditable={false}
          />
        </View>

        <View style={styles.gapContainer}>
          <Text style={{ ...font(600, 16, colors.primaryColor1) }}>Horario</Text>
          {selectCompany?.schedules?.map((item) => (
            <View style={styles.timingContainer} key={item?.day}>
              <Text style={font(600, 14, colors.descriptionColor)}>{item?.day}</Text>
              <Text style={font(400, 14, colors.descriptionColor)}>
                {`${item?.start_time} - ${item?.end_time}`}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    height: pixel(75),
    width: pixel(75),
    borderRadius: 100,
  },
  imageContainer: {
    height: pixel(75),
    width: pixel(75),
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4.0,
    elevation: 2,
  },
  headingContainer: {
    flexDirection: 'row',
    gap: 10,
    padding: wp(20),

    overflow: 'hidden',
  },
  main: {
    paddingHorizontal: wp(17),
    paddingBottom: hp(100),
  },
  mapComtainer: {
    height: hp(165),
    margin: 10,
  },
  timingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '70%',
  },
  gapContainer: { gap: 12, marginVertical: 18 },
  reviewContainer: {
    backgroundColor: colors.whiteColor,
    paddingHorizontal: 20,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4.65,
    elevation: 4,
    gap: 16,
  },
  extraReviewContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  iconStyle: {
    width: pixel(32),
    height: pixel(32),
    borderRadius: 50,
    borderColor: colors.mainColor,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
  },
});
