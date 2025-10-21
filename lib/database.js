import * as SQLite from 'expo-sqlite';

let db;
let initPromise = null;

export async function initDatabase() {
  // If database is already initialized, just return
  if (db) {
    return;
  }

  // If initialization is already in progress, wait for it
  if (initPromise) {
    return initPromise;
  }

  // Start initialization
  initPromise = _initDatabase();
  
  try {
    await initPromise;
  } finally {
    initPromise = null;
  }
}

async function _initDatabase() {
  try {
    console.log('Starting database initialization...');
    
    // Close any existing connection first
    if (db) {
      try {
        await db.closeAsync();
      } catch (closeError) {
        console.log('Error closing existing database:', closeError.message);
      }
      db = null;
    }

    // Open new database connection
    db = await SQLite.openDatabaseAsync('prompts.db');
    console.log('Database opened successfully');
    
    // Test the database connection first
    await db.execAsync('SELECT 1');
    console.log('Database connection test successful');
    
    // Create folders table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS folders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE
      );
    `);
    console.log('Folders table created successfully');

    // Create prompts table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS prompts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        prompt TEXT NOT NULL,
        folderId INTEGER,
        FOREIGN KEY(folderId) REFERENCES folders(id)
      );
    `);
    console.log('Prompts table created successfully');

    // Check if we have any folders
    const result = await db.getFirstAsync('SELECT COUNT(*) as count FROM folders');
    const count = result.count;
    
    if (count === 0) {
      // Insert default folder
      await db.runAsync('INSERT INTO folders (name) VALUES (?)', ['Default']);
      console.log('Default folder created');
      
      // Add sample prompts
      await addSamplePrompts();
    }
    
    console.log('Database initialization completed successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    // Reset database connection on error
    db = null;
    throw error;
  }
}

async function addSamplePrompts() {
  const samplePrompts = [
    {
      title: 'Code Review Assistant',
      prompt: 'Please review this code and provide feedback on:\n1. Code quality and best practices\n2. Potential bugs or issues\n3. Performance improvements\n4. Security considerations',
      folderId: 1
    },
    {
      title: 'Writing Assistant',
      prompt: 'Help me write a professional email about:\n- Clear and concise language\n- Appropriate tone\n- Proper structure\n- Call to action',
      folderId: 1
    },
    {
      title: 'Learning Tutor',
      prompt: 'Explain this concept to me as if I\'m a beginner:\n- Use simple language\n- Provide examples\n- Break down complex ideas\n- Suggest practice exercises',
      folderId: 1
    }
  ];

  for (const promptData of samplePrompts) {
    await db.runAsync(
      'INSERT INTO prompts (title, prompt, folderId) VALUES (?, ?, ?)',
      [promptData.title, promptData.prompt, promptData.folderId]
    );
  }
  
  console.log('Sample prompts added successfully');
}

export function getDb() {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
}

// Add a retry mechanism for database operations
export async function withRetry(operation, maxRetries = 3) {
  let lastError;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      // Ensure database is initialized before each retry
      await initDatabase();
      
      const result = await operation();
      return result;
    } catch (error) {
      lastError = error;
      console.log(`Database operation failed, retry ${i + 1}/${maxRetries}:`, error.message);
      
      // Check if it's a database connection error
      if (error.message.includes('NullPointerException') || 
          error.message.includes('Database not initialized') ||
          error.message.includes('prepareAsync')) {
        
        console.log('Database connection error detected, resetting connection...');
        db = null;
        initPromise = null;
        
        if (i < maxRetries - 1) {
          // Wait a bit before retrying
          await new Promise(resolve => setTimeout(resolve, 200 * (i + 1)));
        }
      } else if (i < maxRetries - 1) {
        // Wait a bit before retrying for other errors
        await new Promise(resolve => setTimeout(resolve, 100 * (i + 1)));
      }
    }
  }
  
  throw lastError;
}

// Function to reset database connection (useful for debugging)
export async function resetDatabase() {
  console.log('Resetting database connection...');
  
  if (db) {
    try {
      await db.closeAsync();
    } catch (error) {
      console.log('Error closing database:', error.message);
    }
  }
  
  db = null;
  initPromise = null;
  
  console.log('Database connection reset');
}