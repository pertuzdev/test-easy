import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import OrderStatus from '../../components/OrderStatus/OrderStatus';
import CouponOrderStatus from '../../components/OrderStatus/CouponOrderStatus';
import OrderRating from '../Dashboard/labsPharmacy/Component/OrderRating';
import AppointmentDetails from './AppointmentDetails';
import RNFS from 'react-native-fs';
import AppointmentDetailsConsultas from './AppointmentDetailsConsultas';
import Appointments from './Appointments';

const Stack = createStackNavigator();

export default function ActivityStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Dashboard */}
      <Stack.Screen name="Appoinments" component={Appointments} />
      <Stack.Screen name="OrderStatus" component={OrderStatus} />
      <Stack.Screen name="OrderRating" component={OrderRating} />
      <Stack.Screen name="AppointmentDetails" component={AppointmentDetails} />
      <Stack.Screen name="AppointmentDetailsConsultas" component={AppointmentDetailsConsultas} />
      <Stack.Screen name="CouponOrderStatus" component={CouponOrderStatus} />
    </Stack.Navigator>
  );
}

export const appDirectory = `${RNFS.DocumentDirectoryPath}/EasyMd`;

export async function createAppDirectory() {
  try {
    const directoryExists = await RNFS.exists(appDirectory);
    if (!directoryExists) {
      await RNFS.mkdir(appDirectory);
    }
  } catch (error) {
    console.error('Failed to create app directory:', error);
  }
}
