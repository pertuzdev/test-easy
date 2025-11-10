import React from 'react';
import PropTypes from 'prop-types';
import IncrementDecrementItemBox from './IncrementDecrementItemBox';

export default function ItemsCardBox({
  item,
  handleIncrement,
  handleDecrement,
  handleQuantityChange,
  handleQuantityChangeVariant,
  handleIncrementVariant,
  handleDecrementVariant,
}) {

  return (
    <>
      {item?.quantity > 0 && (
        <IncrementDecrementItemBox
          item={item}
          incrementTap={() => {
            handleIncrement(item);
          }}
          decrementTap={() => {
            handleDecrement(item);
          }}
          onTapChange={(value) => {
            handleQuantityChange(item, value);
          }}
        />
      )}
      {item?.variants?.map((variant) => (
        variant?.quantity > 0 && (
          <IncrementDecrementItemBox
            key={variant?.id}
            item={{ ...variant, currency: item?.currency, photo: item?.photo }}
            incrementTap={() => {
              handleIncrementVariant(item, variant?.id);
            }}
            decrementTap={() => {
              handleDecrementVariant(item, variant?.id);
            }}
            onTapChange={(value) => {
              handleQuantityChangeVariant(item, value, variant?.id);
            }}
          />
        )
      ))}
    </>
  );
}

ItemsCardBox.propTypes = {
  item: PropTypes.object.isRequired,
  handleIncrement: PropTypes.func.isRequired,
  handleDecrement: PropTypes.func.isRequired,
  handleQuantityChange: PropTypes.func.isRequired,
  handleQuantityChangeVariant: PropTypes.func.isRequired,
  handleIncrementVariant: PropTypes.func.isRequired,
  handleDecrementVariant: PropTypes.func.isRequired,
};

