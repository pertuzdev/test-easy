import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import ChatSupportConsultas from './ChatSupportConsultas';

function ChatSupportInetiate(props) {
  const { t } = useTranslation();

  const [value, setValue] = useState('');
  const [selectedOption, setSelectedOption] = useState(1);
  var client;

  return (
    <ChatSupportConsultas
      headerTitle={t('medical_consult.appointment')}
      innerTitle={t('medical_consult.almost_there')}
      value={value}
      setValue={setValue}
      selectedOption={selectedOption}
      setSelectedOption={setSelectedOption}
      onPressActualiza={async () => {
        await client.sendMessage(
          {
            message: value,
          },
          (response) => {
            console.log('ChatSupportScreen: ', response);
          }
        );
      }}
      onPressEmpezar={() => { }}
      videoOnPress={() => {
        setSelectedOption(1);
      }}
      chatOnPress={() => {
        setSelectedOption(2);
      }}
    />
  );
}

export default ChatSupportInetiate;
