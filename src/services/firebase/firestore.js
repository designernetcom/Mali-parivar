import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../../config/firebase';

/**
 * Remove undefined values from object (recursively)
 * Firestore doesn't accept undefined values
 * @param {Object} obj
 * @returns {Object}
 */
const removeUndefined = (obj) => {
  if (obj === null || obj === undefined) {
    return null;
  }

  if (Array.isArray(obj)) {
    return obj.map(item => removeUndefined(item)).filter(item => item !== undefined);
  }

  if (typeof obj === 'object') {
    const cleaned = {};
    Object.keys(obj).forEach(key => {
      const value = obj[key];
      if (value !== undefined) {
        cleaned[key] = removeUndefined(value);
      }
    });
    return cleaned;
  }

  return obj;
};

/**
 * Get a single document by ID
 * @param {string} collectionName
 * @param {string} docId
 * @returns {Promise<Object|null>}
 */
export const getDocument = async (collectionName, docId) => {
  try {
    const docRef = doc(db, collectionName, docId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting document:', error);
    throw error;
  }
};

/**
 * Get all documents from a collection
 * @param {string} collectionName
 * @returns {Promise<Array>}
 */
export const getAllDocuments = async (collectionName) => {
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error('Error getting documents:', error);
    throw error;
  }
};

/**
 * Add a new document to a collection
 * @param {string} collectionName
 * @param {Object} data
 * @returns {Promise<string>} Document ID
 */
export const addDocument = async (collectionName, data) => {
  try {
    // Remove undefined values before saving to Firestore
    const cleanedData = removeUndefined({
      ...data,
      metadata: {
        ...data.metadata,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
        status: data.metadata?.status || 'pending',
      },
    });

    const docRef = await addDoc(collection(db, collectionName), cleanedData);
    return docRef.id;
  } catch (error) {
    console.error('Error adding document:', error);
    throw error;
  }
};

/**
 * Update an existing document
 * @param {string} collectionName
 * @param {string} docId
 * @param {Object} data
 * @returns {Promise<void>}
 */
export const updateDocument = async (collectionName, docId, data) => {
  try {
    const docRef = doc(db, collectionName, docId);
    await updateDoc(docRef, {
      ...data,
      'metadata.updatedAt': Timestamp.now(),
    });
  } catch (error) {
    console.error('Error updating document:', error);
    throw error;
  }
};

/**
 * Delete a document
 * @param {string} collectionName
 * @param {string} docId
 * @returns {Promise<void>}
 */
export const deleteDocument = async (collectionName, docId) => {
  try {
    await deleteDoc(doc(db, collectionName, docId));
  } catch (error) {
    console.error('Error deleting document:', error);
    throw error;
  }
};

/**
 * Query documents with filters
 * @param {string} collectionName
 * @param {Array} filters - Array of {field, operator, value}
 * @param {string} orderByField
 * @param {number} limitCount
 * @returns {Promise<Array>}
 */
export const queryDocuments = async (
  collectionName,
  filters = [],
  orderByField = null,
  limitCount = null
) => {
  try {
    let q = collection(db, collectionName);

    // Apply filters
    if (filters.length > 0) {
      const constraints = filters.map((filter) =>
        where(filter.field, filter.operator, filter.value)
      );
      q = query(q, ...constraints);
    }

    // Apply ordering
    if (orderByField) {
      q = query(q, orderBy(orderByField));
    }

    // Apply limit
    if (limitCount) {
      q = query(q, limit(limitCount));
    }

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error('Error querying documents:', error);
    throw error;
  }
};

/**
 * Convert Firestore Timestamp to Date
 * @param {Timestamp} timestamp
 * @returns {Date}
 */
export const timestampToDate = (timestamp) => {
  if (timestamp && timestamp.toDate) {
    return timestamp.toDate();
  }
  return null;
};
