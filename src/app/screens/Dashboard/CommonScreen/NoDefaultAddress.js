import React from 'react';
import { View } from 'react-native';
import { EmptyList, PrimaryButton } from '../../../components';
import { font, hp } from '../../../utils';
import { useTranslation } from 'react-i18next';
import { navigate } from '../../../navigation/RouterServices';

const NoDefaultAddress = () => {
  const { t } = useTranslation();
  return (
    <>
      <EmptyList title={t('address.register_address')} />
      <View style={{ paddingVertical: hp(50), paddingHorizontal: 20, position: 'absolute', bottom: 50, width: '100%' }}>
        <PrimaryButton
          title={t('primary_Button.go_to_address')}
          textStyles={{ ...font(400, 14) }}
          onPress={() => navigate('Addresses')}
        />
      </View>
    </>
  );
};

export default NoDefaultAddress;
