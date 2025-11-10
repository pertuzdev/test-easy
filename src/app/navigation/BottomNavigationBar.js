import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, Keyboard, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  HeartIconSvg,
  HomeIconSvg,
  MessageIconSvg,
  AppointmentsIcon,
  OrdersIcon,
  OrdersDarkIcon,
} from '../../assets/icons';
import { colors, pixel, font, hp, wp } from '../utils';
import HomeNavigator from './HomeNavigator';
import Favourites from '../screens/favourites/Favourites';
import { CommonHeader, EmptyList } from '../components';
import Appointments from '../screens/Activity/Appointments';
import Orders from '../screens/Activity/Orders';

const Tab = createBottomTabNavigator();

function BottomNavigationBar() {
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  const TabArr = [
    {
      route: 'HomeNavigator',
      label: 'Inicio',
      activeIcon: <HomeIconSvg stoke={colors.blueColor} />,
      component: HomeNavigator,
    },
    {
      route: 'Favorit',
      label: 'Favoritos',
      activeIcon: <HeartIconSvg fill={colors.backgroundColor} />,
      component: Favourites,
    },
    {
      route: 'Appointments',
      label: 'Consultas',
      activeIcon: <AppointmentsIcon fill={colors.backgroundColor} />,
      component: Appointments,
    },
    {
      route: 'Orders',
      label: 'Ordenes',
      activeIcon: <OrdersIcon fill={colors.backgroundColor} />,
      darkIcon: <OrdersDarkIcon />,
      component: Orders,
    },
    {
      route: 'Message',
      label: 'Mensajes',
      activeIcon: <MessageIconSvg fill={colors.backgroundColor} />,
      component: MessageScreen,
    },
  ];

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
    });
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
    });

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  return (
    <Tab.Navigator
      tabBarPosition="bottom"
      options={{ unmountOnBlur: true }}
      screenOptions={{
        headerShown: false,
        swipeEnabled: false,
        tabBarScrollEnabled: true,
        tabBarActiveTintColor: 'tomato',
        tabBarStyle: [styles.tabStyle, { margin: isKeyboardVisible ? 0 : 15 }],
        tabBarHideOnKeyboard: true,
      }}
    >
      {TabArr.map((item, index) => {
        return (
          <Tab.Screen
            key={index}
            name={item.route}
            component={item.component}
            options={{
              tabBarIcon: ({ focused }) => {
                const iconColor = focused ? colors.primaryColor1 : colors.backgroundColor;
                return React.cloneElement(
                  item.route === 'Orders' && focused ? item.darkIcon : item.activeIcon,
                  { fill: iconColor }
                );
              },
              tabBarLabel: ({ focused }) => (
                <Text
                  style={{
                    ...font(
                      600,
                      10,
                      focused ? colors.primaryColor1 : colors.descriptionColor
                    ),
                  }}
                >
                  {item.label}
                </Text>
              ),
            }}
          />
        );
      })}
    </Tab.Navigator>
  );
}

export default BottomNavigationBar;

const styles = StyleSheet.create({
  tabStyle: {
    height: hp(55),
    borderRadius: pixel(40),
    paddingBottom: 5,
    shadowColor: colors.shadowColor,
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    position: 'absolute',
  },
  imageStyle: {
    width: wp(25),
    height: hp(25),
  },
});

export const MessageScreen = () => {
  return (
    <View style={{ flex: 1, paddingTop: hp(40), backgroundColor: colors.backgroundColor }}>
      <CommonHeader title="Message" />
      <EmptyList title="Todavía no tienes mensajes" />
    </View>
  );
};

