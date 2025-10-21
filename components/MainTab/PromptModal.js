import PromptItem from '@/components/PromptItem';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { FlatList, Modal, StyleSheet, TouchableOpacity } from 'react-native';

export default function PromptModal({ visible, onClose, prompts, onSelect }) {
  return (
    <Modal visible={visible} animationType="slide">
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>Select a Prompt</ThemedText>

        <FlatList
          data={prompts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.promptItem} onPress={() => onSelect(item)}>
              <PromptItem prompt={item} />
            </TouchableOpacity>
          )}
        />

        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <ThemedText style={styles.buttonText}>Close</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, marginBottom: 20 },
  promptItem: { padding: 12, backgroundColor: '#f9f9f9', borderRadius: 8, marginBottom: 10 },
  closeButton: {
    backgroundColor: '#FF3B30',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
