import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Animated, Platform, StyleSheet, View } from 'react-native';
import React from 'react';
import { hp, pixel, wp } from '../../utils';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
const CompanyItemPlaceholder = () => {
  // Handle animation
  const avatarRef = React.createRef();
  const firstLineRef = React.createRef();
  const secondLineRef = React.createRef();

  React.useEffect(() => {
    const company = Animated.stagger(400, [
      avatarRef.current.getAnimated(),
      Animated.parallel([firstLineRef.current.getAnimated(), secondLineRef.current.getAnimated()]),
    ]);
    Animated.loop(company).start();
  }, []);

  return (
    <View style={company_styles.item}>
      <View style={company_styles.image_container}>
        <ShimmerPlaceholder ref={avatarRef} style={company_styles.image} stopAutoRun />
      </View>
      <View style={company_styles.company}>
        <ShimmerPlaceholder ref={firstLineRef} stopAutoRun style={company_styles.text} />
        <View
          style={[
            company_styles.company_name,
            { marginLeft: Platform.OS === 'android' ? wp(-25) : wp(-45), marginTop: 10 },
          ]}
        >
          <ShimmerPlaceholder ref={secondLineRef} stopAutoRun style={company_styles.text} />
        </View>
      </View>
    </View>
  );
};

export default CompanyItemPlaceholder;
const company_styles = StyleSheet.create({
  company_name: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 5,
  },
  company: {
    justifyContent: 'center',
    marginLeft: wp(16),
    flex: 1,
  },
  pill: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FCECAC',
    marginTop: 10,
    borderRadius: 4,
    height: hp(13),
    width: undefined,
    paddingHorizontal: 10,
    marginLeft: 5,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: pixel(11),
  },
  item: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginVertical: 5,
    borderRadius: 15,
    backgroundColor: '#fff',
    marginHorizontal: 14,
  },
  image_container: {
    width: pixel(64),
    height: pixel(64),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: pixel(11),
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    backgroundColor: '#fff',
  },
  text: {
    borderRadius: 10,
  },
});
