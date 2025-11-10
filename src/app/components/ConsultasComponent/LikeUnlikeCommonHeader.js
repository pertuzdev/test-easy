import React from 'react';
import {
  Image,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, hp, wp, font } from '../../utils';
import { HeartPlusIcon, RateBackground } from '../../../assets/image';
import FormInput from '../input/FormInput';
import PrimaryButton from '../PrimaryButton';
import StarRating from 'react-native-star-rating-widget';
import { CloseIconCircle } from '../CommonUseIcon';
import { goBack } from '../../navigation/RouterServices';
import { Checkbox } from 'react-native-paper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const CustomCheckBox = ({ status = false, title = 'Si', color = '#0080FF', onPress }) => {
  return (
    <TouchableOpacity
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onPress={onPress}
    >
      <Checkbox.Android status={status ? 'checked' : 'unchecked'} color={color} />
      <Text style={{ ...font(400, 14, colors.descriptionColor) }}>{title}</Text>
    </TouchableOpacity>
  );
};
function LikeUnlikeCommonHeader({
  value,
  setValue,
  onReady,
  btnTitle,
  inputBoxTitle,
  title1,
  title2,
  title3,
  ratingCompleted,
  ratingValue = 0,
  ratingCompleted1,
  ratingValue1 = 0,
  imageSource = HeartPlusIcon,
  loading,
  rateDelievery,
  setRateDelievery,
  alreadyRated = false,
  showDoctorRating = false,
}) {
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground source={RateBackground} style={{ alignItems: 'center' }} resizeMode="cover">
        <KeyboardAwareScrollView contentContainerStyle={styles.innerContainer}>
          <View style={styles.iconStyle}>
            <CloseIconCircle
              containerStyle={{ backgroundColor: colors.boxColor, height: 30, width: 30 }}
              onPress={() => goBack()}
            />
          </View>
          <Text style={styles.titleTextStyle}>{title1}</Text>
          <Image source={imageSource} style={styles.searchIcon} />
          <Text style={[styles.titleTextStyle2, { marginBottom: 10 }]}>{title2}</Text>
          <StarRating
            rating={ratingValue}
            onChange={ratingCompleted}
            enableHalfStar={false}
            starStyle={{ marginHorizontal: 2 }}
          />
          {showDoctorRating ? (
            <>
              <Text style={[styles.titleTextStyle2, { marginBottom: 10 }]}>{title3}</Text>
              <StarRating
                rating={ratingValue1}
                onChange={ratingCompleted1}
                enableHalfStar={false}
                starStyle={{ marginHorizontal: 2 }}
              />
            </>
          ) : (
            <>
              <Text style={styles.titleTextStyle2}>{title3}</Text>
              <View style={{ flexDirection: 'row', gap: wp(50) }}>
                <CustomCheckBox status={rateDelievery == 1} onPress={() => setRateDelievery(1)} />
                <CustomCheckBox
                  status={rateDelievery == 0}
                  onPress={() => setRateDelievery(0)}
                  title="No"
                />
              </View>
            </>
          )}
          <View style={styles.inputContainer}>
            <FormInput
              label={inputBoxTitle}
              labelText={{ textAlign: 'center', ...font(400, 14, colors.descriptionColor) }}
              placeholder=""
              value={value}
              onChangeText={(message) => setValue(message)}
              minHeight={hp(100)}
              multiline={true}
              containerStyle={styles.boxContainer}
              color={colors.secondaryColor2}
            />
          </View>
          {alreadyRated ? null : (
            <PrimaryButton
              title={btnTitle}
              buttonStyles={[styles.buttonStyles]}
              textStyles={styles.textStyles}
              onPress={onReady}
              loading={loading}
            />
          )}
        </KeyboardAwareScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
}

export default LikeUnlikeCommonHeader;

const styles = StyleSheet.create({
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.mainColor,
    borderWidth: 0.5,
    borderRadius: 10,
    height: hp(45),
    width: wp(328),
  },
  textStyles: {
    ...font(400, 16, colors.primaryColor1),
  },
  inputContainer: {
    marginBottom: hp(10),
    width: wp(328),
    justifyContent: 'center',
    marginTop: hp(55),
  },
  boxContainer: {
    marginBottom: 15,
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    alignItems: 'center',
    paddingTop: hp(40),
  },
  iconStyle: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-end',
    marginRight: 30,
    marginTop: 20,
  },
  searchIcon: {
    width: wp(160),
    height: hp(130),
    resizeMode: 'contain',
  },
  innerContainer: {
    alignItems: 'center',
    width: '90%',
    paddingBottom: 70,
  },
  titleTextStyle: {
    marginTop: 15,
    marginBottom: 20,
    textAlign: 'center',
    ...font(600, 20, colors.primaryColor1),
  },
  titleTextStyle2: {
    marginTop: 25,
    marginBottom: 15,
    ...font(600, 16, colors.primaryColor1),
  },
  likeUnlikeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 30,
    gap: 20,
  },
});
