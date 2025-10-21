import { ThemedText } from '@/components/themed-text';
import { useUpdatePrompt } from '@/hooks/useUpdatePrompt';
import React, { useState } from 'react';
import { Modal, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

export default function EditPromptModal({ visible, onClose, prompt }) {
  const [title, setTitle] = useState(prompt.title);
  const [promptText, setPromptText] = useState(prompt.prompt);
  const { mutate, isLoading } = useUpdatePrompt();

  const handleSave = () => {
    mutate(
      { id: prompt.id, title, prompt: promptText, listadelprompt: prompt.listadelprompt },
      { onSuccess: onClose }
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalContainer}>
        <ThemedText style={styles.heading}>Edit Prompt</ThemedText>

        <TextInput
          style={styles.input}
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Prompt Text"
          value={promptText}
          onChangeText={setPromptText}
          multiline
        />

        <View style={styles.buttons}>
          <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
            <ThemedText>Cancel</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleSave} style={styles.saveButton} disabled={isLoading}>
            <ThemedText>{isLoading ? 'Saving...' : 'Save Changes'}</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    margin: 20,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 5,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  multiline: { height: 80, textAlignVertical: 'top' },
  buttons: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10 },
  cancelButton: { marginRight: 10 },
  saveButton: { backgroundColor: '#007AFF', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
});
