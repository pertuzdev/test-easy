import React from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import PricingNumbers from './PricingNumbers';
import PlusMinusButton from './PlusMinusButton';

const ProductPriceDetails = ({
  selectItem,
  userData,
  currency,
  handleDecrement,
  handleIncrement,
  handleQuantityChange,
  actionChild = (<></>),
}) => {
  return (
    <>
      <View style={{ marginTop: 10 }} />
      {selectItem?.variants?.length > 0 ? (
        <>
          <PricingNumbers
            title={'Precio por unidad'}
            showPromoPrice={!!userData?.active_plan}
            currency={currency}
            regularPrice={selectItem?.price_regular}
            price={selectItem?.price}
            actionChild={actionChild}
            isHorizontal
            isSubTitle2 />
          {selectItem?.variants?.map((variant, index) => (
            <PricingNumbers
              key={variant?.id}
              title={variant?.name}
              showPromoPrice={!!userData?.active_plan}
              currency={currency}
              regularPrice={variant?.price_regular}
              price={variant?.price}
              actionChild={
                <PlusMinusButton
                  selectItem={variant}
                  handleDecrement={() => handleDecrement(variant?.id)}
                  handleIncrement={() => handleIncrement(variant?.id)}
                  handleQuantityChange={(value) => handleQuantityChange(variant?.id, value)}
                />
              }
              isHorizontal
              isSubTitle2={index % 2} />
          ))}
        </>
      ) : (
        <PricingNumbers
          title={'Precio unitario'}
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

ProductPriceDetails.propTypes = {
  selectItem: PropTypes.object.isRequired,
  userData: PropTypes.object.isRequired,
  currency: PropTypes.string.isRequired,
  actionChild: PropTypes.element,
  handleDecrement: PropTypes.func.isRequired,
  handleIncrement: PropTypes.func.isRequired,
  handleQuantityChange: PropTypes.func.isRequired,
};

export default ProductPriceDetails;

