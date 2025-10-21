// services/folders.js
import { getDb, initDatabase, withRetry } from '@/lib/database';

export async function getAllFoldersWithPrompts() {
  return withRetry(async () => {
    await initDatabase();
    const db = getDb();

    const folders = await db.getAllAsync('SELECT * FROM folders ORDER BY id');
    const prompts = await db.getAllAsync('SELECT * FROM prompts ORDER BY id');

    const foldersWithPrompts = folders.map(folder => ({
      ...folder,
      PROMPTS_APP: prompts.filter(p => p.folderId === folder.id),
    }));

    console.log('Folders with prompts:', foldersWithPrompts);
    return foldersWithPrompts;
  });
}

export async function insertFolder({ name }) {
  return withRetry(async () => {
    await initDatabase();
    const db = getDb();

    const result = await db.runAsync('INSERT INTO folders (name) VALUES (?)', [name]);
    console.log('Folder inserted:', result.lastInsertRowId);
    return result.lastInsertRowId;
  });
}

export async function updateFolder({ id, name }) {
  return withRetry(async () => {
    await initDatabase();
    const db = getDb();

    const result = await db.runAsync('UPDATE folders SET name = ? WHERE id = ?', [name, id]);
    console.log('Folder updated:', result.changes);
    return result.changes;
  });
}

export async function deleteFolder(id) {
  return withRetry(async () => {
    await initDatabase();
    const db = getDb();

    await db.runAsync('DELETE FROM prompts WHERE folderId = ?', [id]);
    console.log('Prompts in folder deleted');

    const result = await db.runAsync('DELETE FROM folders WHERE id = ?', [id]);
    console.log('Folder deleted:', result.changes);
    return result.changes;
  });
}

export async function getFolderById(id) {
  return withRetry(async () => {
    await initDatabase();
    const db = getDb();

    const folder = await db.getFirstAsync('SELECT * FROM folders WHERE id = ?', [id]);
    console.log('Fetched folder:', folder);
    return folder;
  });
}
