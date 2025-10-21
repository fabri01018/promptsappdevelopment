import { ThemedText } from '@/components/themed-text';
import { ScrollView, StyleSheet } from 'react-native';
import FolderItem from './FolderItem';

export default function FolderList({ folders }) {
  return (
    <ScrollView style={styles.scrollView}>
      {folders.length === 0 ? (
        <ThemedText>No folders available</ThemedText>
      ) : (
        folders.map((folder) => (
          <FolderItem key={folder.id} folder={folder} />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
});
