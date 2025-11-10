import database, { firebase } from '@react-native-firebase/database';

export default function useFireChatApp() {
  return { isInit: firebase?.apps?.length > 0, chatApp: firebase, chatDatabase: database };
}

