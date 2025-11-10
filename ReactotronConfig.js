import Reactotron, { networking, openInEditor } from 'reactotron-react-native';
import apisaucePlugin from 'reactotron-apisauce';

Reactotron.configure()
  .useReactNative(
    apisaucePlugin({
    }),
    networking(),
    openInEditor()
  )
  .connect();
