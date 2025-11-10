import React, { useEffect } from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import { font } from '../../../utils';
import usePlan from '../../../services/ScreenAPI/usePlan';
import { goBack, navigate } from '../../../navigation/RouterServices';
import { useTranslation } from 'react-i18next';

function PlanCheck() {
  const { loading, plan, freeTrial } = usePlan();
  const { t } = useTranslation();
  useEffect(() => {
    if (!loading) {
      if (plan || freeTrial) {
        goBack();
        navigate('Vitals');
      }
    }
  }, [plan, loading]);
  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#EF2E4F',
        flex: 1,
      }}
    >
      <ActivityIndicator color={'#fff'} />
      <Text style={font(500, 14, '#fff')}>{t('videoCall.loading_call')}</Text>
    </View>
  );
}

export default PlanCheck;
