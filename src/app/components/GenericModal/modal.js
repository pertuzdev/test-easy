import React from 'react';

import ModalComponent from './ModalComponent';
import ModalComponentWithCallContainer from './ModalComponentWithCallContainer';
import { CallChatContext } from '../CallChatHook/store';

export default function Modal(props) {
  if (!CallChatContext._currentValue) {
    return <ModalComponent {...props} />;
  } else {
    return <ModalComponentWithCallContainer {...props} />;
  }
}
