import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { RootNavigator } from './src/navigation/RootNavigator';
import { useEffect } from 'react';
import reactotron from './src/config/reactotron';
import "@library/styles/global.css";
import { PortalHost } from '@rn-primitives/portal'
import { Toaster } from 'sonner-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  useEffect(() => {
    if (__DEV__) {
      reactotron?.log('App started');
    }
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <RootNavigator />
        <StatusBar style="auto" />
        <PortalHost />
        <Toaster />
      </SafeAreaProvider>

    </GestureHandlerRootView>
  );
}
