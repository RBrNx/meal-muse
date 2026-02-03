import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { RootNavigator } from './src/navigation/RootNavigator';
import { useEffect } from 'react';
import reactotron from './src/config/reactotron';

export default function App() {
  useEffect(() => {
    if (__DEV__) {
      reactotron?.log('App started');
    }
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <RootNavigator />
      <StatusBar style="auto" />
    </GestureHandlerRootView>
  );
}
