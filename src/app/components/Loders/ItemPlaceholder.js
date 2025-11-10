import React from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { hp, wp, pixel } from '../../utils';
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

function ItemPlaceholder() {
  const avatarRef = React.createRef();
  const firstLineRef = React.createRef();
  const secondLineRef = React.createRef();

  React.useEffect(() => {
    const company = Animated.stagger(400, [
      avatarRef.current.getAnimated(),
      // Animated.parallel([firstLineRef.current.getAnimated()]),
    ]);
    Animated.loop(company).start();
  }, []);

  return (
    <View style={styles.main_container}>
      <View style={styles.container}>
        <ShimmerPlaceholder ref={avatarRef} style={styles.shimmer} stopAutoRun />
      </View>
    </View>
  );
}
function ProductsPlaceholder() {
  // Handle animation
  const firstLineRef = React.createRef();
  React.useEffect(() => {
    const company = Animated.stagger(400, [
      Animated.parallel([firstLineRef?.current.getAnimated()]),
    ]);
    Animated.loop(company).start();
  }, []);
  return (
    <View style={styles.box}>
      <View style={styles.row_center}>
        <ShimmerPlaceholder ref={firstLineRef} stopAutoRun />
      </View>
      <View style={styles.items}>
        <ItemPlaceholder />
        <ItemPlaceholder />
        <ItemPlaceholder />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  box: {
    marginVertical: 10,
    overflow: 'hidden',
  },
  items: {
    backgroundColor: '#fff',
    marginTop: 10,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    backgroundColor: '#fff',
    elevation: 5,
    flexDirection: 'row',
  },
  main_container: {
    margin: 10,
    width: wp(80),
    overflow: 'hidden',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexDirection: 'column',
  },
  container: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    width: undefined,
  },
  shimmer: {
    width: pixel(90),
    height: pixel(30),
    marginVertical: hp(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  row_center: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export { ProductsPlaceholder, ItemPlaceholder };
