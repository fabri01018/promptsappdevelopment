import { ThemedText } from '@/components/themed-text';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function SelectedPrompt({ prompt }) {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.text}>
        {prompt ? prompt.prompt : 'No prompt selected'}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
    marginBottom: 12,
    minHeight: 60,
    justifyContent: 'center',
  },
  text: { fontSize: 16 },
});
