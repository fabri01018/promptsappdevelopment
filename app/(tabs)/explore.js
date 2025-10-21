import FolderList from '@/components/FolderList';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useFolders } from '@/hooks/useFolders';
import React from 'react';
import { StyleSheet } from 'react-native';

export default function ExploreScreen() {
  const { data: folders = [], isLoading, error } = useFolders();

  // Debug: Log folders data
  console.log('ExploreScreen folders:', folders);

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Loading folders...</ThemedText>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Error: {error.message}</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Folders & Prompts
      </ThemedText>
      <FolderList folders={folders} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});
