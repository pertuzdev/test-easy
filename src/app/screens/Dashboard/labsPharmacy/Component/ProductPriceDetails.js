import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { colors, font } from '../../../../utils';
import PricingNumbers from './PricingNumbers';
import { useTranslation } from 'react-i18next';

const ProductPriceDetails = ({
  selectItem,
  userData,
  currency,
  actionChild = (<></>),
}) => {
  const { t } = useTranslation();

  return (
    <>
      <View style={{ marginTop: 10 }} />
      {selectItem?.variants?.length > 0 ? (
        <>
          {selectItem?.variants?.map((variant, index) => (
            <PricingNumbers
              key={variant?.id}
              title={variant?.name}
              showPromoPrice={!!userData?.active_plan}
              currency={currency}
              regularPrice={variant?.price_regular}
              price={variant?.price}
              isHorizontal
              isSubTitle2={index % 2} />
          ))}
          <View style={styles.containerSession}>
            <Text style={styles.descStyles}>
              {t('product_price_details.session_quantity_label')}
            </Text>
            {actionChild}
          </View>
        </>
      ) : (
        <PricingNumbers
          title={[0, 4, 1].includes(selectItem?.company?.type) ? '' : t('product_price_details.in_person')}
          showPromoPrice={!!userData?.active_plan}
          currency={currency}
          regularPrice={selectItem?.price_regular}
          price={selectItem?.price}
          actionChild={actionChild}
          isHorizontal />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  descStyles: {
    ...font(400, 14, colors.descriptionColor),
  },
  containerSession: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

ProductPriceDetails.propTypes = {
  selectItem: PropTypes.object.isRequired,
  userData: PropTypes.object.isRequired,
  currency: PropTypes.string.isRequired,
  actionChild: PropTypes.element,
};

export default ProductPriceDetails;
