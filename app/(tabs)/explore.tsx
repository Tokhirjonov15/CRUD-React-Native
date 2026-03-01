import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ExploreScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Info</ThemedText>
      <ThemedText style={styles.text}>
        Bu demo ilova `Home` bo&apos;limida oddiy CRUD (Create, Read, Update, Delete) amallarini bajaradi.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 12,
  },
  text: {
    textAlign: 'center',
    opacity: 0.8,
  },
});
