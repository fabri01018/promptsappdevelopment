import AddPromptButton from '@/components/AddPromptButton';
import AddPromptModal from '@/components/AddPromptModal';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useFolders } from '@/hooks/useFolders';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';

import CopyButton from '@/components/MainTab/CopyButton';
import PromptModal from '@/components/MainTab/PromptModal';
import SelectedPrompt from '@/components/MainTab/SelectedPrompt';
import SelectPromptButton from '@/components/MainTab/SelectPromptButton';

export default function MainTab() {
  const { data: folders = [], isLoading, error } = useFolders();
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [userMessage, setUserMessage] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);

  const allPrompts = folders.flatMap((folder) => folder.PROMPTS_APP || []);

  if (isLoading)
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Loading prompts...</ThemedText>
      </ThemedView>
    );

  if (error)
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Error: {error.message}</ThemedText>
      </ThemedView>
    );

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <ThemedView style={styles.content}>
            <ThemedText type="title" style={styles.title}>
              Compose Prompt
            </ThemedText>

          <SelectedPrompt prompt={selectedPrompt} />

          <SelectPromptButton onPress={() => setModalVisible(true)} />

          <TextInput
            style={styles.input}
            placeholder="Write your message..."
            value={userMessage}
            onChangeText={setUserMessage}
            multiline
          />

          <CopyButton
            disabled={!selectedPrompt}
            textToCopy={
              selectedPrompt ? `${selectedPrompt.prompt}\n${userMessage}` : ''
            }
          />

          <AddPromptButton onPress={() => setAddModalVisible(true)} />

          <PromptModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            prompts={allPrompts}
            onSelect={(prompt) => {
              setSelectedPrompt(prompt);
              setModalVisible(false);
            }}
          />

          <AddPromptModal
            visible={addModalVisible}
            onClose={() => setAddModalVisible(false)}
            listId={1} // or dynamic folder ID
          />
          </ThemedView>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 80, // ensures bottom buttons aren't hidden
  },
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: { fontSize: 24, marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    minHeight: 60,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
});

