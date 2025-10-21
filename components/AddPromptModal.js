import { ThemedText } from '@/components/themed-text';
import { useCreatePrompt } from '@/hooks/useCreatePrompt';
import { useFolders } from '@/hooks/useFolders';
import { insertFolder } from '@/repositories/folders';
import React, { useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

export default function AddPromptModal({ visible, onClose, listId }) {
  const [title, setTitle] = useState('');
  const [promptText, setPromptText] = useState('');
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [showFolderPicker, setShowFolderPicker] = useState(false);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const { mutate, isLoading } = useCreatePrompt();
  const { data: folders = [], isLoading: foldersLoading, error: foldersError } = useFolders();

  const handleSave = () => {
    if (!title || !promptText) return;

    // Use selected folder or default to folder 1
    const folderId = selectedFolderId || 1;

    mutate(
      { title, prompt: promptText, folderId },
      {
        onSuccess: () => {
          setTitle('');
          setPromptText('');
          setSelectedFolderId(null);
          onClose(); // close the modal
        },
      }
    );
  };

  const handleFolderSelect = (folderId) => {
    setSelectedFolderId(folderId);
    setShowFolderPicker(false);
  };

  const handleCreateNewFolder = () => {
    setShowCreateFolder(true);
    setShowFolderPicker(false);
  };

  const handleSaveNewFolder = async () => {
    if (!newFolderName.trim()) return;
    
    try {
      console.log('Creating new folder:', newFolderName.trim());
      const newFolderId = await insertFolder({ name: newFolderName.trim() });
      console.log('New folder created with ID:', newFolderId);
      
      setSelectedFolderId(newFolderId);
      setNewFolderName('');
      setShowCreateFolder(false);
      
      // Show success message
      Alert.alert('Success', 'Folder created successfully!');
      
      // The useFolders hook will automatically refetch due to React Query
    } catch (error) {
      console.error('Error creating folder:', error);
      
      // Provide more specific error messages
      let errorMessage = 'Failed to create folder';
      if (error.message.includes('NullPointerException')) {
        errorMessage = 'Database connection error. Please try again.';
      } else if (error.message.includes('UNIQUE constraint failed')) {
        errorMessage = 'A folder with this name already exists.';
      } else if (error.message.includes('Database not initialized')) {
        errorMessage = 'Database is not ready. Please try again.';
      }
      
      Alert.alert('Error', errorMessage);
    }
  };

  const handleCancelCreateFolder = () => {
    setNewFolderName('');
    setShowCreateFolder(false);
  };

  const getSelectedFolderName = () => {
    if (!selectedFolderId) return 'Select Folder';
    const folder = folders.find(f => f.id === selectedFolderId);
    return folder ? folder.name : 'Select Folder';
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <ThemedText style={styles.heading}>Add a New Prompt</ThemedText>
          
          {/* Folder Selection */}
          {foldersLoading ? (
            <View style={styles.folderSelector}>
              <ThemedText style={styles.folderSelectorText}>
                📁 Loading folders...
              </ThemedText>
            </View>
          ) : foldersError ? (
            <View style={styles.folderSelector}>
              <ThemedText style={styles.folderSelectorText}>
                📁 Error loading folders
              </ThemedText>
            </View>
          ) : (
            <TouchableOpacity 
              style={styles.folderSelector}
              onPress={() => setShowFolderPicker(!showFolderPicker)}
            >
              <ThemedText style={styles.folderSelectorText}>
                📁 {getSelectedFolderName()}
              </ThemedText>
              <ThemedText style={styles.dropdownArrow}>
                {showFolderPicker ? '▲' : '▼'}
              </ThemedText>
            </TouchableOpacity>
          )}

          {/* Folder Picker Dropdown */}
          {showFolderPicker && !foldersLoading && !foldersError && (
            <View style={styles.folderPicker}>
              <ScrollView 
                style={styles.folderScrollView}
                showsVerticalScrollIndicator={true}
                nestedScrollEnabled={true}
              >
                {folders.length > 0 ? (
                  folders.map((folder) => (
                    <TouchableOpacity
                      key={folder.id}
                      style={[
                        styles.folderOption,
                        selectedFolderId === folder.id && styles.selectedFolderOption
                      ]}
                      onPress={() => handleFolderSelect(folder.id)}
                    >
                      <ThemedText style={[
                        styles.folderOptionText,
                        selectedFolderId === folder.id && styles.selectedFolderOptionText
                      ]}>
                        📁 {folder.name}
                      </ThemedText>
                    </TouchableOpacity>
                  ))
                ) : (
                  <View style={styles.folderOption}>
                    <ThemedText style={styles.folderOptionText}>
                      No folders available
                    </ThemedText>
                  </View>
                )}
                
                {/* Create New Folder Option */}
                <TouchableOpacity
                  style={styles.createFolderOption}
                  onPress={handleCreateNewFolder}
                >
                  <ThemedText style={styles.createFolderOptionText}>
                    ➕ Create New Folder
                  </ThemedText>
                </TouchableOpacity>
              </ScrollView>
            </View>
          )}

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
        </ScrollView>

        {/* Create Folder Modal */}
        {showCreateFolder && (
          <View style={styles.createFolderModal}>
            <View style={styles.createFolderContent}>
              <ThemedText style={styles.createFolderTitle}>Create New Folder</ThemedText>
              <TextInput
                style={styles.input}
                placeholder="Folder name"
                value={newFolderName}
                onChangeText={setNewFolderName}
                autoFocus
              />
              <View style={styles.createFolderButtons}>
                <TouchableOpacity 
                  style={styles.cancelButton} 
                  onPress={handleCancelCreateFolder}
                >
                  <ThemedText>Cancel</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.saveButton} 
                  onPress={handleSaveNewFolder}
                  disabled={!newFolderName.trim()}
                >
                  <ThemedText>Create</ThemedText>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        
        <View style={styles.buttons}>
          <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
            <ThemedText>Cancel</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleSave} style={styles.saveButton} disabled={isLoading}>
            <ThemedText>{isLoading ? 'Saving...' : 'Save'}</ThemedText>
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
    maxHeight: '90%',
    minHeight: '70%',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  folderSelector: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  folderSelectorText: {
    fontSize: 16,
    color: '#333',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#666',
  },
  folderPicker: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#fff',
    maxHeight: 200,
  },
  folderScrollView: {
    maxHeight: 180,
  },
  folderOption: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedFolderOption: {
    backgroundColor: '#e3f2fd',
  },
  folderOptionText: {
    fontSize: 16,
    color: '#333',
  },
  selectedFolderOptionText: {
    color: '#1976d2',
    fontWeight: 'bold',
  },
  createFolderOption: {
    padding: 12,
    backgroundColor: '#f0f8ff',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  createFolderOptionText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  multiline: { 
    height: 80, 
    textAlignVertical: 'top' 
  },
  buttons: { 
    flexDirection: 'row', 
    justifyContent: 'flex-end', 
    marginTop: 10 
  },
  cancelButton: { 
    marginRight: 10 
  },
  saveButton: { 
    backgroundColor: '#007AFF', 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 8 
  },
  createFolderModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createFolderContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    width: '80%',
    elevation: 5,
  },
  createFolderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  createFolderButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
  },
});
