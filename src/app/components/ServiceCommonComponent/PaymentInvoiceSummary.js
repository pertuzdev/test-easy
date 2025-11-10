import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
// Utils
import { colors, font } from '../../utils';

export default function PaymentInvoiceSummary({
  subTotal,
  discount,
  shipping,
  total,
  showDiscount = true,
  showShipping = true,
  currency = '$',
}) {
  const { t } = useTranslation();
  return (
    <View>
      <View style={styles.line} />
      <View style={styles.bottomText}>
        <Text style={styles.summaryText}>{t('Cart.subTotal')}</Text>
        <Text style={styles.valueTextStyle}>
          {' '}
          {currency} {subTotal}
        </Text>
      </View>
      {showDiscount && discount ? (
        <View style={styles.bottomText}>
          <Text style={styles.summaryText}>{t('Cart.discount')}</Text>
          <Text style={styles.valueTextStyle}>
            -{currency} {discount}
          </Text>
        </View>
      ) : null}
      {/* Remove the commented shipping code for the order status */}
      {showShipping ? (
        <View style={styles.bottomText}>
          <Text style={styles.summaryText}>{t('Cart.shipping')} </Text>
          <Text style={styles.valueTextStyle}>
            {currency} {Number(shipping).toFixed(2)}
          </Text>
        </View>
      ) : null}

      <View style={styles.line} />
      <View style={styles.bottomText}>
        <Text style={[styles.summaryText, { ...font(600, 14, colors.primaryColor1) }]}>
          {t('Cart.total')}
        </Text>
        <Text style={[styles.valueTextStyle, { fontWeight: '600' }]}>
          {' '}
          {currency} {total}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  line: {
    borderTopWidth: 0.5,
    borderColor: colors.descriptionColor,
    marginBottom: 15,
  },
  bottomText: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 5,
  },
  summaryText: {
    justifyContent: 'space-between',
    ...font(400, 14, colors.primaryColor1),
    marginBottom: 8,
  },
  valueTextStyle: {
    ...font(400, 14, colors.descriptionColor),
  },
});
