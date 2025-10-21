// services/prompts.js
import { getDb, initDatabase, withRetry } from '@/lib/database';

export async function insertPrompt({ title, prompt, folderId }) {
  return withRetry(async () => {
    await initDatabase();
    const db = getDb();

    const result = await db.runAsync(
      'INSERT INTO prompts (title, prompt, folderId) VALUES (?, ?, ?)',
      [title, prompt, folderId]
    );
    console.log('Prompt inserted:', result.lastInsertRowId);
    return result.lastInsertRowId;
  });
}

export async function updatePrompt({ id, title, prompt, folderId }) {
  return withRetry(async () => {
    await initDatabase();
    const db = getDb();

    const result = await db.runAsync(
      'UPDATE prompts SET title = ?, prompt = ?, folderId = ? WHERE id = ?',
      [title, prompt, folderId, id]
    );
    console.log('Prompt updated:', result.changes);
    return result.changes;
  });
}

export async function deletePrompt(id) {
  return withRetry(async () => {
    await initDatabase();
    const db = getDb();

    const result = await db.runAsync('DELETE FROM prompts WHERE id = ?', [id]);
    console.log('Prompt deleted:', result.changes);
    return result.changes;
  });
}

export async function getPromptById(id) {
  return withRetry(async () => {
    await initDatabase();
    const db = getDb();

    const prompt = await db.getFirstAsync('SELECT * FROM prompts WHERE id = ?', [id]);
    console.log('Fetched prompt:', prompt);
    return prompt;
  });
}

export async function getPromptsByFolder(folderId) {
  return withRetry(async () => {
    await initDatabase();
    const db = getDb();

    const prompts = await db.getAllAsync(
      'SELECT * FROM prompts WHERE folderId = ? ORDER BY id',
      [folderId]
    );
    console.log('Fetched prompts for folder:', folderId, prompts);
    return prompts;
  });
}
