import { ThemedText } from '@/components/themed-text';
import { useDeletePrompt } from '@/hooks/useDeletePrompt';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import EditPromptModal from './EditPromptModal';

export default function PromptItem({ prompt }) {
  const { mutate: deletePrompt, isLoading } = useDeletePrompt();
  const [expanded, setExpanded] = useState(false);
  const [editVisible, setEditVisible] = useState(false);

  const handleDelete = () => {
    console.log('Delete button pressed for prompt:', prompt.id);
    deletePrompt(prompt.id);
  };

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };

  const MAX_LENGTH = 100; // characters before truncating
  const isLong = prompt.prompt?.length > MAX_LENGTH;
  const displayedText = expanded
    ? prompt.prompt
    : isLong
    ? prompt.prompt.slice(0, MAX_LENGTH) + '...'
    : prompt.prompt;

  return (
    <View style={styles.promptContainer}>
      <View style={styles.textContainer}>
        <ThemedText style={styles.promptTitle}>{prompt.title}</ThemedText>
        <ThemedText style={styles.promptContent}>{displayedText}</ThemedText>

        {isLong && (
          <TouchableOpacity onPress={toggleExpanded}>
            <ThemedText style={styles.toggleText}>
              {expanded ? 'Show less ▲' : 'Show more ▼'}
            </ThemedText>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          onPress={() => setEditVisible(true)}
          style={styles.editButton}
        >
          <ThemedText style={styles.buttonText}>Edit</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleDelete}
          disabled={isLoading}
          style={styles.deleteButton}
        >
          <ThemedText style={styles.deleteButtonText}>
            {isLoading ? 'Deleting...' : 'Delete'}
          </ThemedText>
        </TouchableOpacity>
      </View>

      {editVisible && (
        <EditPromptModal
          visible={editVisible}
          onClose={() => setEditVisible(false)}
          prompt={prompt}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  promptContainer: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    marginVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  textContainer: {
    marginBottom: 8,
  },
  promptTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  promptContent: {
    fontSize: 14,
    color: '#555',
  },
  toggleText: {
    color: '#007AFF',
    marginTop: 4,
    fontSize: 13,
    fontWeight: '500',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  editButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginRight: 8,
  },
  deleteButton: {
    backgroundColor: '#ff3b30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
