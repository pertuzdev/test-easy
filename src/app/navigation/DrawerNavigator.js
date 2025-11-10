import * as React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { createDrawerNavigator, DrawerItem } from '@react-navigation/drawer';
import { ScrollView } from 'react-native-virtualized-view';
import { useTranslation } from 'react-i18next';
// Utils
import { colors, hp, wp, pixel, font } from '../utils';
// Components
import GenericIcon from '../components/vector_icon/GenericIcon';
import { CloseIconCircle, ProfileHeader } from '../components';
// navigation
import { goBack, navigate } from './RouterServices';
import BottomNavigationBar from './BottomNavigationBar';
// redux
import { useDispatch } from 'react-redux';
import { setLogout } from '../redux/LoginSignup/LoginSignupSlice';
import { supportContactUrl } from '../services/supportContact';
import VersionCheck from 'react-native-version-check';

const Drawer = createDrawerNavigator();

// Screen options
const screenOptions = {
  headerShown: false,
  swipeEnabled: false,
  drawerStyle: {
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    paddingHorizontal: wp(17),
    paddingTop: 30,
    paddingBottom: 20,
    width: '80%',
    backgroundColor: colors.whiteColor,
  },
};

function CustomDrawerContent(props) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [version, setVersion] = React.useState(null);

  // TO DO
  // Different drawer items
  const DrawerItems = [
    { key: 1, label: t('drawer.my_profile'), navigateTo: 'Profile' },
    { key: 2, label: t('Mi plan EasyMD'), navigateTo: 'Plans' },
    { key: 3, label: t('Planes EasyMD'), navigateTo: 'EasyMdPlans' },
    { key: 5, label: t('Métodos de pago'), navigateTo: 'PaymentMethod' },
    { key: 6, label: t('Mis direcciones'), navigateTo: 'Addresses' },
    { key: 7, label: t('Soporte'), navigateTo: 'ChatSupportInetiate' },
    // { key: 8, label: t("Mi EasyMD ID"), navigateTo: "EasyMdId" },
    { key: 9, label: t('Preguntas frecuentes'), navigateTo: 'FAQ' },
    { key: 10, label: t('Términos y condiciones'), navigateTo: 'TermsAndConditions' },
    { key: 11, label: t('Cerrar sesión'), icon: 'login' },
  ];

  // handle the drawer item press
  const handlePress = async (item) => {
    if (item.label == t('Cerrar sesión')) {
      dispatch(setLogout(null));
    } else if (item.label === t('Soporte')) {
      supportContactUrl();
    } else {
      navigate(item.navigateTo ? item.navigateTo : 'Profile');
    }
  };

  React.useEffect(() => {
    VersionCheck.needUpdate().then((res) => setVersion(res?.currentVersion));
  }, []);
  return (
    <SafeAreaView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.closeIconContainer}>
          <CloseIconCircle
            iconSize={24}
            containerStyle={styles.closeIconContainerStyle}
            onPress={() => goBack()}
          />
        </View>

        <ProfileHeader />
        <View style={styles.mainContainer}>
          {DrawerItems.map((item) => (
            <DrawerItem
              key={item.label} // Add a unique key for each item
              style={styles.drawerItem}
              icon={() => (
                <View
                  style={[styles.iconContainer, styles.itemIcon]}
                  onPress={() => props.navigation.closeDrawer()}
                >
                  <GenericIcon
                    isMaterialCommunityIcons
                    name={item.icon ? item.icon : 'arrow-right'}
                    style={styles.icon}
                  />
                </View>
              )}
              label={item.label}
              labelStyle={styles.labelText}
              onPress={() => handlePress(item)}
            />
          ))}
        </View>

        <Text style={{ ...font(400, 12, colors.descriptionColor) }}>{t('app_name_app')}</Text>
        <Text style={{ ...font(400, 10, colors.descriptionColor), marginBottom: 40 }}>
          {t('version')} {version}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
export default function MyDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={screenOptions}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="BottomNavigationBar" component={BottomNavigationBar} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  closeIconContainer: {
    height: 34,
    width: 34,
    alignSelf: 'flex-end',
  },
  itemIcon: {
    height: 24,
    width: 24,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.textInputColor,
    borderRadius: 100,
  },
  mainContainer: { paddingVertical: hp(20) },
  labelText: { ...font(600, 14, colors.descriptionColor), marginLeft: wp(-20) },
  drawerItem: { marginLeft: wp(-5) },
  icon: {
    color: colors.primaryColor1,
    fontSize: pixel(20),
  },
  closeIconContainerStyle: { height: 30, width: 30, backgroundColor: colors.boxColor },
});
