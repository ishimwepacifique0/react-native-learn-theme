import { StatusBar } from 'expo-status-bar';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

import { StyleSheet, Switch, Text, View,Button ,TouchableHighlight } from 'react-native';
import { LoginScreen } from './loginScreen';



export default function Home() {

    const { theme, handleToggleChangeTheme } = useContext(ThemeContext);

    
  return (
    <>
      <LoginScreen />
      </>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:   '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
