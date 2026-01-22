import {
  addDocument,
  getAllDocuments,
  getDocument,
  updateDocument,
  deleteDocument,
  queryDocuments,
} from '../firebase/firestore';

const COLLECTION_NAME = 'registrations';

/**
 * Create a new registration
 * @param {Object} registrationData - Complete registration data
 * @returns {Promise<string>} Registration ID
 */
export const createRegistration = async (registrationData) => {
  try {
    const docId = await addDocument(COLLECTION_NAME, registrationData);
    return docId;
  } catch (error) {
    console.error('Error creating registration:', error);
    throw new Error('Failed to create registration');
  }
};

/**
 * Get all registrations
 * @returns {Promise<Array>} Array of all registrations
 */
export const getAllRegistrations = async () => {
  try {
    const registrations = await getAllDocuments(COLLECTION_NAME);
    return registrations;
  } catch (error) {
    console.error('Error getting registrations:', error);
    throw new Error('Failed to fetch registrations');
  }
};

/**
 * Get a single registration by ID
 * @param {string} registrationId
 * @returns {Promise<Object|null>} Registration object or null
 */
export const getRegistrationById = async (registrationId) => {
  try {
    const registration = await getDocument(COLLECTION_NAME, registrationId);
    return registration;
  } catch (error) {
    console.error('Error getting registration:', error);
    throw new Error('Failed to fetch registration');
  }
};

/**
 * Update an existing registration
 * @param {string} registrationId
 * @param {Object} updatedData
 * @returns {Promise<void>}
 */
export const updateRegistration = async (registrationId, updatedData) => {
  try {
    await updateDocument(COLLECTION_NAME, registrationId, updatedData);
  } catch (error) {
    console.error('Error updating registration:', error);
    throw new Error('Failed to update registration');
  }
};

/**
 * Delete a registration
 * @param {string} registrationId
 * @returns {Promise<void>}
 */
export const deleteRegistration = async (registrationId) => {
  try {
    await deleteDocument(COLLECTION_NAME, registrationId);
  } catch (error) {
    console.error('Error deleting registration:', error);
    throw new Error('Failed to delete registration');
  }
};

/**
 * Search registrations by name, email, or phone
 * @param {string} searchTerm
 * @returns {Promise<Array>} Filtered registrations
 */
export const searchRegistrations = async (searchTerm) => {
  try {
    const allRegistrations = await getAllRegistrations();

    if (!searchTerm) {
      return allRegistrations;
    }

    const lowerSearchTerm = searchTerm.toLowerCase();

    return allRegistrations.filter((registration) => {
      const firstName = registration.personalInfo?.firstName?.toLowerCase() || '';
      const lastName = registration.personalInfo?.lastName?.toLowerCase() || '';
      const email = registration.personalInfo?.email?.toLowerCase() || '';
      const phone = registration.personalInfo?.phoneNumber || '';
      const voterId = registration.identityDocuments?.voterIdNumber?.toLowerCase() || '';

      return (
        firstName.includes(lowerSearchTerm) ||
        lastName.includes(lowerSearchTerm) ||
        email.includes(lowerSearchTerm) ||
        phone.includes(searchTerm) ||
        voterId.includes(lowerSearchTerm)
      );
    });
  } catch (error) {
    console.error('Error searching registrations:', error);
    throw new Error('Failed to search registrations');
  }
};

/**
 * Filter registrations by status
 * @param {string} status - 'pending', 'reviewed', or 'approved'
 * @returns {Promise<Array>} Filtered registrations
 */
export const filterByStatus = async (status) => {
  try {
    if (!status || status === 'all') {
      return await getAllRegistrations();
    }

    const filters = [{ field: 'metadata.status', operator: '==', value: status }];
    const registrations = await queryDocuments(COLLECTION_NAME, filters);
    return registrations;
  } catch (error) {
    console.error('Error filtering registrations:', error);
    throw new Error('Failed to filter registrations');
  }
};

/**
 * Update registration status
 * @param {string} registrationId
 * @param {string} newStatus - 'pending', 'reviewed', or 'approved'
 * @returns {Promise<void>}
 */
export const updateRegistrationStatus = async (registrationId, newStatus) => {
  try {
    await updateDocument(COLLECTION_NAME, registrationId, {
      'metadata.status': newStatus,
    });
  } catch (error) {
    console.error('Error updating status:', error);
    throw new Error('Failed to update status');
  }
};
