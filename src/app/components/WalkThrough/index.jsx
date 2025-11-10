import Tooltip from 'react-native-walkthrough-tooltip';
import React from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { setSteps, setCurrentStep, setShowWalkThrough, setFinished } from '../../redux/WalkTrough/WalkTroughSlice';
import WalkThroughDialog from '../WalkThroughDialog';
import { StyleSheet, Linking } from 'react-native';
import { OneSignal } from 'react-native-onesignal';

const WalkThrough = ({ data, children }) => {
  const dispatch = useDispatch();
  const { showWalkThrough, steps, currentStep } = useSelector((store) => store.WalkTroughReducer);

  const handleBtnCommand = (commandName) => {
    switch (commandName) {
      case 'next': {
        const nextStep = steps.find((step) => step.id === data.nextStep);
        OneSignal.User.addTag('tutorial_status', `${currentStep?.id || 0}`);
        dispatch(setCurrentStep(nextStep));
        break;
      }
      case 'prev': {
        const prevStep = steps.find((step) => step.id === data.prevStep);
        OneSignal.User.addTag('tutorial_status', `${currentStep?.id || 0}`);
        dispatch(setCurrentStep(prevStep));
        break;
      }
      case 'close': {
        OneSignal.User.addTag('tutorial_status', `${currentStep?.id || 0}`);
        dispatch(setSteps([]));
        dispatch(setCurrentStep({}));
        dispatch(setShowWalkThrough(false));
        dispatch(setFinished(true));
        break;
      }
      case 'whatsappRedirect': {
        OneSignal.User.addTag('tutorial_status', 'completed');
        Linking.openURL('https://wa.link/jo7oye');
        dispatch(setSteps([]));
        dispatch(setCurrentStep({}));
        dispatch(setShowWalkThrough(false));
        dispatch(setFinished(true));
        break;
      }
      default:
        break;
    }
  };

  return (
    <Tooltip
      isVisible={showWalkThrough && data?.id === currentStep?.id}
      allowChildInteraction={false}
      tooltipStyle={styles.tooltipStyle}
      arrowStyle={styles.arrowStyle}
      contentStyle={styles.contentStyle}
      childrenWrapperStyle={[!data?.isVoid && styles.childrenWrapperStyle, data?.isCard && { borderRadius: 10, paddingLeft: 12 }]}
      onClose={() => { }}
      content={
        <WalkThroughDialog
          title={data?.title}
          subTitle={data?.content}
          primaryBtnText={data?.primaryBtnText}
          secondaryBtnText={data?.secondaryBtnText}
          primaryIconName={data?.primaryIconName}
          themeBtnPrimary={data?.themeBtnPrimary}
          themeBtnSecondary={data?.themeBtnSecondary}
          primaryBtnAction={() => handleBtnCommand(data?.primaryBtnCommand)}
          secondaryBtnAction={() => handleBtnCommand(data?.secondaryBtnCommand)}
          closeAction={() => handleBtnCommand('close')} />
      }
      placement="top"
    >
      {children}
    </Tooltip>
  );
};

const styles = StyleSheet.create({
  tooltipStyle: {
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
  arrowStyle: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },
  contentStyle: {
    height: '100%',
    width: '100%',
    backgroundColor: 'transparent',
  },
  childrenWrapperStyle: {
    backgroundColor: '#FAFAFA',
    borderRadius: 25,
  },
});

WalkThrough.propTypes = {
  data: PropTypes.object,
  children: PropTypes.node.isRequired,
};

export default WalkThrough;
