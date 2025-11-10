import { StyleSheet, Text, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { colors, hp, font, wp } from '../../utils';
import { Circle } from 'react-native-svg';
import { useTranslation } from 'react-i18next';

export default function PedometerRangeSelector({ steps = 0 }) {
  const { t } = useTranslation();
  const [stepCount, setStepCount] = useState(steps);
  // set the pedometer value according to steps
  function AdjustPedo() {
    if (steps > 0 && steps < 10000) {
      setStepCount(steps / 100);
    } else if (steps >= 10000) {
      setStepCount(100);
    } else {
      setStepCount(0);
    }
  }

  // call the AdjustPedo once on every render or re-render
  useEffect(() => AdjustPedo(), [steps]);
  return (
    <View style={{ flex: 1, alignItems: 'center', width: '100%', width: wp(320) }}>
      <AnimatedCircularProgress
        size={250}
        width={15}
        fill={stepCount || 0}
        rotation={270}
        tintColor={colors.mainColor}
        backgroundColor={colors.textInputColor}
        padding={10}
        arcSweepAngle={180}
        style={{ height: hp(170), marginVertical: 10 }}
        renderCap={({ center }) => (
          <Circle cx={center.x} cy={center.y} r={10} opacity={1} fill={colors.mainColor} />
        )}
      />
      <View style={styles.pedometerRange}>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ ...font(600, 16, colors.primaryColor1) }}>2500</Text>
          <Text style={{ ...font(400, 14, colors.primaryColor1) }}>{t('pedometer.steps')}</Text>
        </View>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ ...font(600, 16, colors.primaryColor1) }}>10,000</Text>
          <Text style={{ ...font(400, 14, colors.primaryColor1) }}>{t('pedometer.steps')}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pedometerRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: wp(25),
    marginTop: hp(-30),
  },
});
