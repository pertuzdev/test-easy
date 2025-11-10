import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View, StyleSheet, Alert } from 'react-native';
import { Menu, Provider } from 'react-native-paper';
import { hp, wp } from '../../../utils';
import { useDispatch, useSelector } from 'react-redux';
import { GetPersonalInfo } from '../../../services/ScreenAPI/PersonalInfoAPI';
import { setCredit, setUserData } from '../../../redux/LoginSignup/LoginSignupSlice';
import { goBack, navigate } from '../../../navigation/RouterServices';
import GenericIcon from '../../vector_icon/GenericIcon';
import dayjs from 'dayjs';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

const ChatScreenMenu = ({ doctor }) => {
  const dispatch = useDispatch();
  const [visible, setVisible] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [loadin, setLoading] = useState(false);

  const openMenu = () => {
    setVisible(true);
  };
  const closeMenu = () => setVisible(false);
  const { isAppointmentRated } = useSelector((store) => store.userAppointmentReducer);
  const { userData, token } = useSelector((store) => store.loginSignupReducer);

  useEffect(() => {
    if (
      doctor?.type &&
      (doctor?.type === 'general' || doctor?.type === 'psychology' || doctor?.type === 'pediatric')
    ) {
      setShowMenu(true);
    } else {
      setShowMenu(false);
    }
  }, []);

  async function getUserInfo() {
    try {
      const response = await GetPersonalInfo({ token });
      await Promise.all([dispatch(setUserData(response?.data?.user))]);
      await Promise.all([dispatch(setCredit(response?.data?.credits))]);
    } catch (error) {
      firebase.crashlytics().log('get data failed ProfileData');
      firebase.crashlytics().recordError(error);
    }
  }

  async function deleteAppointmentInfo() {
    try {
      setLoading(true);
      await getUserInfo();
      navigate('FeedBackScreen', { appointmentId: doctor?.appointmentId, navigateTo: 'Home' });
    } catch (error) {
      setLoading(false);
      firebase.crashlytics().log('deleteAppointmentInfo failure');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  async function endAppointment() {
    await deleteAppointmentInfo();
  }

  async function confirmAppointmentComplete(isAppointmentRated) {
    if (isAppointmentRated) {
      navigate('Home');
    } else {
      await endAppointment();
    }
  }
  if (!showMenu) {return null;}
  return (
    <View style={[styles.menuItems, visible && styles.visible]}>
      <Provider>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
          }}
        >
          <Menu
            style={styles.menu}
            visible={visible}
            onDismiss={closeMenu}
            anchor={
              <TouchableOpacity onPress={openMenu}>
                <GenericIcon
                  name={'dots-vertical'}
                  style={{
                    fontSize: 24,
                    color: 'black',
                  }}
                  isMaterialCommunityIcons={true}
                />
              </TouchableOpacity>
            }
          >
            <Menu.Item
              style={styles.menuItem}
              onPress={() => confirmAppointmentComplete(isAppointmentRated)}
              title="Terminar Consulta"
            />
          </Menu>
        </View>
      </Provider>
    </View>
  );
};
const styles = StyleSheet.create({
  menu: {
    top: hp(35),
    left: -160,
    position: 'absolute',
    zIndex: 100,
    width: wp(170),
    justifyContent: 'flex-end',
    // backgroundColor: "#222",
  },

  menuItem: {
    height: hp(35),
  },
  menuItems: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginRight: 10,
    marginTop: 8,
    position: 'absolute',
    right: 0,
    zIndex: 100,
    top: hp(45),
  },
  visible: {
    width: '100%',
    zIndex: 1000,
    height: '100%',
  },
});

export default ChatScreenMenu;
