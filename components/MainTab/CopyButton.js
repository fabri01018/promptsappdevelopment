import { ThemedText } from '@/components/themed-text';
import * as Clipboard from 'expo-clipboard';
import React from 'react';
import { Alert, StyleSheet, TouchableOpacity } from 'react-native';

export default function CopyButton({ textToCopy, disabled }) {
  const handleCopy = async () => {
    if (!textToCopy) return;
    await Clipboard.setStringAsync(textToCopy);
    Alert.alert('Copied!', 'The combined prompt has been copied to clipboard.');
  };

  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      disabled={disabled}
      onPress={handleCopy}
    >
      <ThemedText style={styles.text}>Copy Combinedd Text</ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#34C759',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  disabled: { backgroundColor: '#a5d6a7' },
  text: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
