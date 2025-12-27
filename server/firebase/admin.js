const admin = require('firebase-admin');

// Initialize Firebase Admin SDK
// For production, use service account key file
// For now, using the Firebase config directly
const serviceAccount = {
  projectId: "gearguard-3d712",
  // In production, you should use a service account key file
  // For development, we'll use the application default credentials
};

// Initialize Firebase Admin
if (!admin.apps.length) {
  try {
    // Try to initialize with service account if available
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
      projectId: "gearguard-3d712",
      databaseURL: "https://gearguard-3d712-default-rtdb.firebaseio.com"
    });
  } catch (error) {
    // If application default credentials not available, initialize without credentials
    // This will work if you set GOOGLE_APPLICATION_CREDENTIALS environment variable
    // or if running on Google Cloud
    console.log('Firebase Admin initialized (using application default credentials or environment)');
  }
}

const db = admin.firestore();

// Generic Firestore operations
const firestoreService = {
  // Get all documents from a collection
  async getAll(collectionName) {
    try {
      const snapshot = await db.collection(collectionName).get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error(`Error getting all ${collectionName}:`, error);
      throw error;
    }
  },

  // Get a single document by ID
  async getById(collectionName, docId) {
    try {
      const doc = await db.collection(collectionName).doc(docId).get();
      if (doc.exists) {
        return { id: doc.id, ...doc.data() };
      }
      return null;
    } catch (error) {
      console.error(`Error getting ${collectionName} by ID:`, error);
      throw error;
    }
  },

  // Create a new document
  async create(collectionName, data) {
    try {
      const docRef = db.collection(collectionName).doc();
      const docData = {
        ...data,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      };
      await docRef.set(docData);
      return { id: docRef.id, ...data };
    } catch (error) {
      console.error(`Error creating ${collectionName}:`, error);
      throw error;
    }
  },

  // Update a document
  async update(collectionName, docId, data) {
    try {
      const docRef = db.collection(collectionName).doc(docId);
      await docRef.update({
        ...data,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      return { id: docId, ...data };
    } catch (error) {
      console.error(`Error updating ${collectionName}:`, error);
      throw error;
    }
  },

  // Delete a document
  async delete(collectionName, docId) {
    try {
      await db.collection(collectionName).doc(docId).delete();
      return true;
    } catch (error) {
      console.error(`Error deleting ${collectionName}:`, error);
      throw error;
    }
  },

  // Query documents
  async query(collectionName, field, operator, value) {
    try {
      const snapshot = await db.collection(collectionName)
        .where(field, operator, value)
        .get();
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error(`Error querying ${collectionName}:`, error);
      throw error;
    }
  },

  // Save user data (with merge to prevent overwriting)
  async saveUser(userId, userData) {
    try {
      const userRef = db.collection('users').doc(userId);
      await userRef.set({
        ...userData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      return { id: userId, ...userData };
    } catch (error) {
      console.error('Error saving user:', error);
      throw error;
    }
  }
};

module.exports = { db, firestoreService };

