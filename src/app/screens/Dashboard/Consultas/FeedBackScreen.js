import React, { useState } from 'react';
import LikeUnlikeCommonHeader from '../../../components/ConsultasComponent/LikeUnlikeCommonHeader';
import { HeartPlusIcon } from '../../../../assets/image';
import { useSelector, useDispatch } from 'react-redux';
import { goBack, navigate } from '../../../navigation/RouterServices';
import { appointemntRating } from '../../../services/ScreenAPI/ProductFavoriteAPI';
import { setIsAppointmentRated } from '../../../redux/Appointment/AppointmentSlice';
import { notify } from '../../../utils/notifications';
import { useTranslation } from 'react-i18next';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

import PropTypes from 'prop-types';
function FeedBackScreen(props) {
  const { appointmentId, navigateTo } = props.route.params;
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [value, setValue] = useState('');
  const [rating, setRating] = useState(0);
  const [rating2, setRating2] = useState(0);
  const { token, userData } = useSelector((store) => store.loginSignupReducer);
  const [loading, setLoading] = useState(false);

  async function rateAppointment() {
    if (rating == 0) {
      notify({ type: 'error', title: t('feedback_screen.rating_Error') });
      return;
    } else if (rating2 == 0) {
      notify({ type: 'error', title: t('feedback_screen.rating2_Error') });
      return;
    }
    setLoading(true);
    try {
      setLoading(true);
      await appointemntRating({
        appointemntId: appointmentId,
        token,
        consultRate: rating,
        doctorRate: rating2,
        comment: value,
      });
      dispatch(setIsAppointmentRated(true));
      setLoading(false);
      if (navigateTo) {
        navigate(navigateTo);
      } else {
        goBack();
      }
    } catch (error) {
      setLoading(false);
      firebase.crashlytics().log('rateAppointment() error');
      firebase.crashlytics().recordError(error);
    }
  }

  return (
    <LikeUnlikeCommonHeader
      loading={loading}
      value={value}
      setValue={setValue}
      onReady={() => {
        rateAppointment();
      }}
      ratingValue={rating}
      ratingCompleted={(rat) => {
        setRating(rat);
      }}
      ratingValue1={rating2}
      ratingCompleted1={(rat) => {
        setRating2(rat);
      }}
      btnTitle={t('feedback_screen.btnTitle')}
      imageSource={HeartPlusIcon}
      inputBoxTitle={t('feedback_screen.input_label')}
      title1={t('feedback_screen.title1')}
      title2={t('feedback_screen.title2')}
      title3={t('feedback_screen.title3')}
      showDoctorRating={true}
    />
  );
}

FeedBackScreen.propTypes = {
  route: PropTypes.shape({
    params: PropTypes.shape({
      appointmentId: PropTypes.number.isRequired,
      navigateTo: PropTypes.string,
    }).isRequired,
  }).isRequired,
};

export default FeedBackScreen;
