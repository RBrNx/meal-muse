import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddMealForm from './components/AddMealFormSC';

const AddMealScreen = () => {
  return (
    <SafeAreaView>
      <ScrollView contentContainerStyle={{ paddingBottom: 32, paddingTop: 16 }}>
        <AddMealForm />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddMealScreen;
