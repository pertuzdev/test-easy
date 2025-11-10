import React from 'react';
import PropTypes from 'prop-types';
import GenericModalComponent from './GenericModalComponent';
import { CallChatContext } from '../CallChatHook/store';
import GenericModalComponentWithCallContainer from './GenericModalComponent';

function GenericModal(props) {
  if (!CallChatContext._currentValue) {
    return <GenericModalComponent {...props} />;
  } else {
    return <GenericModalComponentWithCallContainer {...props} />;
  }
}

GenericModal.propTypes = {
  isVisible: PropTypes.bool.isRequired,
  children: PropTypes.node.isRequired,
};

export default GenericModal;
