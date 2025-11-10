import React, { useState } from 'react';
import { Svg, Ellipse, Defs, LinearGradient, Stop } from 'react-native-svg';
import { colors, font } from '../../utils';
import { Text } from 'react-native';

const PlanIcon = ({ gradientColor1, gradientColor2, width, height, children }) => {
  return (
    <Svg width={width || '329'} height={height || '140'} viewBox="0 0 329 140">
      <Ellipse cx="164.5" cy="52.5" rx="351.5" ry="87.5" fill={'url(#paint0_linear_2640_2157)'} />
      <Defs>
        <LinearGradient
          id={'paint0_linear_2640_2157'}
          x1="164.5"
          y1="-35"
          x2="164.5"
          y2="140"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor={gradientColor1} />
          {/* You can add more stops as needed */}
          <Stop offset="1" stopColor={gradientColor2} />
        </LinearGradient>
      </Defs>
      {children}
    </Svg>
  );
};

export default PlanIcon;
