import { ThemedText } from '@/components/themed-text';
import { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Collapsible from 'react-native-collapsible';
import PromptItem from './PromptItem';

export default function FolderItem({ folder }) {
  const [collapsed, setCollapsed] = useState(true);

  // Debug: Log folder data to see what we're receiving
  console.log('FolderItem received folder:', folder);

  return (
    <View style={styles.folderContainer}>
      <TouchableOpacity onPress={() => setCollapsed(!collapsed)}>
        <ThemedText style={styles.folderTitle}>
          {folder.name || 'Unnamed Folder'} {collapsed ? '▼' : '▲'}
        </ThemedText>
      </TouchableOpacity>

      <Collapsible collapsed={collapsed}>
        {folder.PROMPTS_APP?.length > 0 ? (
          folder.PROMPTS_APP.map((prompt) => (
            <View key={prompt.id} style={styles.promptContainer}>
              <PromptItem prompt={prompt} />
            </View>
          ))
        ) : (
          <ThemedText style={styles.noNotes}>No notes</ThemedText>
        )}
      </Collapsible>
    </View>
  );
}

const styles = StyleSheet.create({
  folderContainer: {
    marginBottom: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  folderTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    paddingVertical: 5,
  },
  promptContainer: {
    backgroundColor: '#d0f0fd', // light blue for more distinction
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    marginLeft: 10,
    marginRight: 10,
    shadowColor: '#000',      // subtle shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,             // for Android shadow
  },
  noNotes: {
    fontSize: 16,
    marginLeft: 10,
    marginTop: 5,
    fontStyle: 'italic',
    color: '#666',
  },
});
