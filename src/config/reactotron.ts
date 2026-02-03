import Reactotron from 'reactotron-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const reactotron = Reactotron.setAsyncStorageHandler(AsyncStorage)
  .configure({
    name: 'Meal Muse',
  })
  .useReactNative({
    asyncStorage: true,
    editor: false,
    networking: {
      ignoreUrls: /\/(symbolicate)/,
    },
    errors: { veto: () => false },
    overlay: false,
  })
  .connect();

export default reactotron;
