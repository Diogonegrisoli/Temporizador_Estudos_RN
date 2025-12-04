import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Temporizador from './components/Temporizador';

export default function App() {
  return (
    <View style={styles.container}>
      <Temporizador></Temporizador>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#002d42ff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
});
