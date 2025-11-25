import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { Title } from '@repo/ui';

export default function App() {
  return (
    <View style={styles.container}>
      <Title>"Chaos was the law of nature; order was the dream of man" by Henry Adams</Title>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
