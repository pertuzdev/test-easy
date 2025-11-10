import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { colors, font } from '../../../../utils';

const PricingNumbers = ({
  title = '',
  showPromoPrice,
  currency,
  regularPrice,
  price,
  actionChild = (<></>),
  isSubTitle2 = false,
}) => {
  return (
    <>
      <Text style={[styles.subTitle1, isSubTitle2 && styles.subTitle2]}>{title}</Text>
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <View style={{
          flexDirection: 'row',
          gap: 6,
          alignItems: 'center',
        }}>
          {showPromoPrice && (
            <Text style={styles.priceRegularText}>
              {currency} {regularPrice}
            </Text>
          )}
          <Text style={styles.itemPriceStyle}>
            {currency} {showPromoPrice ? price : regularPrice}
          </Text>
        </View>
        {actionChild}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  priceRegularText: {
    ...font(400, 12, colors.descriptionColor),
    textDecorationLine: 'line-through',
  },
  itemPriceStyle: {
    ...font(600, 20, colors.pr),
  },
  subTitle1: {
    ...font(400, 14, colors.accentColor),
    fontWeight: 'bold',
  },
  subTitle2: {
    ...font(400, 14, colors.purpleColor), fontWeight: 'bold',
  },
});
PricingNumbers.propTypes = {
  title: PropTypes.string,
  showPromoPrice: PropTypes.bool,
  currency: PropTypes.string.isRequired,
  regularPrice: PropTypes.number.isRequired,
  price: PropTypes.number.isRequired,
  actionChild: PropTypes.element,
  isHorizontal: PropTypes.bool,
  isSubTitle2: PropTypes.bool,
};

export default PricingNumbers;
