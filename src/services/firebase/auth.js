import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth, db } from '../../config/firebase';

/**
 * Sign in admin user with email and password
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object>} User object with admin status
 */
export const loginAdmin = async (email, password) => {
  try {
    // Sign in with email and password
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Check if user is an admin
    const adminDoc = await getDoc(doc(db, 'admins', user.uid));

    if (!adminDoc.exists()) {
      // User is not an admin, sign them out
      await signOut(auth);
      throw new Error('Unauthorized: You do not have admin access');
    }

    // Store admin status in AsyncStorage for persistence
    await AsyncStorage.setItem('isAdmin', 'true');
    await AsyncStorage.setItem('userEmail', user.email);

    return {
      uid: user.uid,
      email: user.email,
      isAdmin: true,
      adminData: adminDoc.data(),
    };
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

/**
 * Sign out current user
 * @returns {Promise<void>}
 */
export const logoutUser = async () => {
  try {
    await signOut(auth);
    // Clear AsyncStorage
    await AsyncStorage.removeItem('isAdmin');
    await AsyncStorage.removeItem('userEmail');
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};

/**
 * Subscribe to auth state changes
 * @param {Function} callback
 * @returns {Function} Unsubscribe function
 */
export const subscribeToAuthChanges = (callback) => {
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      // Check if user is admin
      const adminDoc = await getDoc(doc(db, 'admins', user.uid));

      if (adminDoc.exists()) {
        callback({
          uid: user.uid,
          email: user.email,
          isAdmin: true,
          adminData: adminDoc.data(),
        });
      } else {
        // Not an admin, sign out
        await signOut(auth);
        callback(null);
      }
    } else {
      callback(null);
    }
  });
};

/**
 * Get current authenticated user
 * @returns {Object|null} Current user or null
 */
export const getCurrentUser = () => {
  return auth.currentUser;
};

/**
 * Check if user is admin (from AsyncStorage)
 * @returns {Promise<boolean>}
 */
export const checkIsAdmin = async () => {
  try {
    const isAdmin = await AsyncStorage.getItem('isAdmin');
    return isAdmin === 'true';
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
};
