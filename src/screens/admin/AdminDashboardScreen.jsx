import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl, TouchableOpacity, Modal, SafeAreaView, StatusBar } from 'react-native';
import { Text, Searchbar, ActivityIndicator, Snackbar, Divider, Portal, Dialog, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFonts, Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';
import {
  getAllRegistrations,
  updateRegistrationStatus,
  deleteRegistration,
} from '../../services/api/registrationService';
import { useAuth } from '../../hooks/useAuth';

const STATUS_OPTIONS = ['all', 'pending', 'reviewed', 'approved', 'rejected'];

export default function AdminDashboardScreen({ navigation }) {
  const { logout, user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [registrations, setRegistrations] = useState([]);
  const [filteredRegistrations, setFilteredRegistrations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ visible: false, message: '', type: 'info' });
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [registrationToDelete, setRegistrationToDelete] = useState(null);

  let [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  const stats = {
    total: registrations.length,
    pending: registrations.filter(r => r.metadata?.status === 'pending').length,
    reviewed: registrations.filter(r => r.metadata?.status === 'reviewed').length,
    approved: registrations.filter(r => r.metadata?.status === 'approved').length,
    rejected: registrations.filter(r => r.metadata?.status === 'rejected').length,
  };

  useEffect(() => {
    loadRegistrations();
  }, []);

  useEffect(() => {
    filterRegistrations();
  }, [searchQuery, statusFilter, registrations]);

  const loadRegistrations = async () => {
    try {
      setLoading(true);
      const data = await getAllRegistrations();
      setRegistrations(data);
    } catch (error) {
      console.error('Error loading registrations:', error);
      showSnackbar('Failed to load registrations', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filterRegistrations = () => {
    try {
      let filtered = registrations;

      if (statusFilter !== 'all') {
        filtered = filtered.filter(r => r.metadata?.status === statusFilter);
      }

      if (searchQuery) {
        filtered = filtered.filter(r => {
          const firstName = r.personalInfo?.firstName?.toLowerCase() || '';
          const lastName = r.personalInfo?.lastName?.toLowerCase() || '';
          const email = r.personalInfo?.email?.toLowerCase() || '';
          const phone = r.personalInfo?.phoneNumber || '';
          const voterId = r.identityDocuments?.voterIdNumber?.toLowerCase() || '';

          return (
            firstName.includes(searchQuery.toLowerCase()) ||
            lastName.includes(searchQuery.toLowerCase()) ||
            email.includes(searchQuery.toLowerCase()) ||
            phone.includes(searchQuery) ||
            voterId.includes(searchQuery.toLowerCase())
          );
        });
      }

      setFilteredRegistrations(filtered);
    } catch (error) {
      console.error('Error filtering registrations:', error);
    }
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    loadRegistrations().finally(() => setRefreshing(false));
  }, []);

  const handleStatusChange = async (registrationId, newStatus) => {
    try {
      await updateRegistrationStatus(registrationId, newStatus);
      showSnackbar(`Status updated to ${newStatus}`, 'success');
      loadRegistrations();
      setViewModalVisible(false);
    } catch (error) {
      console.error('Error updating status:', error);
      showSnackbar('Failed to update status', 'error');
    }
  };

  const handleDelete = async () => {
    if (!registrationToDelete) return;
    try {
      await deleteRegistration(registrationToDelete);
      showSnackbar('Registration deleted successfully', 'success');
      loadRegistrations();
      setDeleteDialogVisible(false);
      setRegistrationToDelete(null);
    } catch (error) {
      console.error('Error deleting registration:', error);
      showSnackbar('Failed to delete registration', 'error');
    }
  };

  const confirmDelete = (id) => {
    setRegistrationToDelete(id);
    setDeleteDialogVisible(true);
  };

  const showSnackbar = (message, type = 'info') => {
    setSnackbar({ visible: true, message, type });
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ed6c02';
      case 'reviewed': return '#0288d1';
      case 'approved': return '#2e7d32';
      case 'rejected': return '#d32f2f';
      default: return '#9e9e9e';
    }
  };

  const getStatusBgColor = (status) => {
    switch (status) {
      case 'pending': return '#fff3e0';
      case 'reviewed': return '#e3f2fd';
      case 'approved': return '#e8f5e9';
      case 'rejected': return '#ffebee';
      default: return '#f5f5f5';
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const ViewRegistrationModal = () => {
    if (!selectedRegistration) return null;
    const reg = selectedRegistration;

    return (
      <Modal
        visible={viewModalVisible}
        animationType="slide"
        onRequestClose={() => setViewModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Registration Details</Text>
            <TouchableOpacity onPress={() => setViewModalVisible(false)} style={styles.closeButton}>
              <MaterialCommunityIcons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            {/* Personal Info Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="account" size={20} color="#1976d2" />
                <Text style={styles.sectionTitle}>Personal Information</Text>
              </View>
              <View style={styles.infoGrid}>
                <InfoItem label="Full Name" value={`${reg.personalInfo?.firstName || ''} ${reg.personalInfo?.middleName || ''} ${reg.personalInfo?.lastName || ''}`} />
                <InfoItem label="Email" value={reg.personalInfo?.email} />
                <InfoItem label="Phone" value={reg.personalInfo?.phoneNumber} />
                <InfoItem label="Gender" value={reg.personalInfo?.gender} />
                <InfoItem label="Date of Birth" value={formatDate(reg.personalInfo?.dateOfBirth)} />
                <InfoItem label="Blood Group" value={reg.personalInfo?.bloodGroup} />
              </View>
            </View>

            <Divider style={styles.divider} />

            {/* Address Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="map-marker" size={20} color="#1976d2" />
                <Text style={styles.sectionTitle}>Address Details</Text>
              </View>
              <View style={styles.infoGrid}>
                <InfoItem label="House No" value={reg.addressInfo?.currentAddress?.houseNo} />
                <InfoItem label="Street" value={reg.addressInfo?.currentAddress?.street} />
                <InfoItem label="Area" value={reg.addressInfo?.currentAddress?.area} />
                <InfoItem label="City" value={reg.addressInfo?.currentAddress?.city} />
                <InfoItem label="State" value={reg.addressInfo?.currentAddress?.state} />
                <InfoItem label="Pincode" value={reg.addressInfo?.currentAddress?.pincode} />
              </View>
            </View>

            <Divider style={styles.divider} />

            {/* Constituency Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="vote" size={20} color="#1976d2" />
                <Text style={styles.sectionTitle}>Constituency Details</Text>
              </View>
              <View style={styles.infoGrid}>
                <InfoItem label="Parliamentary" value={reg.addressInfo?.constituencyDetails?.parliamentaryConstituency} />
                <InfoItem label="Assembly" value={reg.addressInfo?.constituencyDetails?.assemblyConstituency} />
                <InfoItem label="Municipal Corp" value={reg.addressInfo?.constituencyDetails?.municipalCorporation} />
                <InfoItem label="Ward" value={reg.addressInfo?.constituencyDetails?.wardNumber} />
              </View>
            </View>

            <Divider style={styles.divider} />

            {/* Identity Documents Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="card-account-details" size={20} color="#1976d2" />
                <Text style={styles.sectionTitle}>Identity Documents</Text>
              </View>
              <View style={styles.infoGrid}>
                <InfoItem label="Aadhar Number" value={reg.identityDocuments?.aadharNumber} />
                <InfoItem label="Voter ID" value={reg.identityDocuments?.voterIdNumber} />
                <InfoItem label="PAN Number" value={reg.identityDocuments?.panNumber} />
              </View>
            </View>

            <Divider style={styles.divider} />

            {/* Status Update Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="update" size={20} color="#1976d2" />
                <Text style={styles.sectionTitle}>Update Status</Text>
              </View>
              <View style={styles.statusButtons}>
                <TouchableOpacity
                  style={[styles.statusBtn, { backgroundColor: '#e3f2fd', borderColor: '#0288d1' }]}
                  onPress={() => handleStatusChange(reg.id, 'reviewed')}
                >
                  <MaterialCommunityIcons name="eye-check" size={18} color="#0288d1" />
                  <Text style={[styles.statusBtnText, { color: '#0288d1' }]}>Review</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.statusBtn, { backgroundColor: '#e8f5e9', borderColor: '#2e7d32' }]}
                  onPress={() => handleStatusChange(reg.id, 'approved')}
                >
                  <MaterialCommunityIcons name="check-circle" size={18} color="#2e7d32" />
                  <Text style={[styles.statusBtnText, { color: '#2e7d32' }]}>Approve</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.statusBtn, { backgroundColor: '#ffebee', borderColor: '#d32f2f' }]}
                  onPress={() => handleStatusChange(reg.id, 'rejected')}
                >
                  <MaterialCommunityIcons name="close-circle" size={18} color="#d32f2f" />
                  <Text style={[styles.statusBtnText, { color: '#d32f2f' }]}>Reject</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    );
  };

  const InfoItem = ({ label, value }) => (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || 'N/A'}</Text>
    </View>
  );

  const RegistrationRow = ({ registration }) => {
    const status = registration.metadata?.status || 'pending';

    return (
      <View style={styles.tableRow}>
        <View style={styles.rowMain}>
          <View style={styles.rowInfo}>
            <Text style={styles.rowName} numberOfLines={1}>
              {registration.personalInfo?.firstName} {registration.personalInfo?.lastName}
            </Text>
            <Text style={styles.rowEmail} numberOfLines={1}>
              {registration.personalInfo?.email}
            </Text>
            <Text style={styles.rowPhone}>
              {registration.personalInfo?.phoneNumber}
            </Text>
          </View>
          <View style={[styles.statusChip, { backgroundColor: getStatusBgColor(status) }]}>
            <Text style={[styles.statusChipText, { color: getStatusColor(status) }]}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Text>
          </View>
        </View>
        <View style={styles.rowActions}>
          <TouchableOpacity
            style={styles.actionIcon}
            onPress={() => {
              setSelectedRegistration(registration);
              setViewModalVisible(true);
            }}
          >
            <MaterialCommunityIcons name="eye" size={20} color="#1976d2" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionIcon}
            onPress={() => confirmDelete(registration.id)}
          >
            <MaterialCommunityIcons name="delete" size={20} color="#d32f2f" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#1976d2" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>Admin Dashboard</Text>
          <Text style={styles.headerSubtitle}>adaptive-icon</Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <MaterialCommunityIcons name="logout" size={20} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { borderLeftColor: '#1976d2' }]}>
          <Text style={styles.statValue}>{stats.total}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={[styles.statCard, { borderLeftColor: '#ed6c02' }]}>
          <Text style={styles.statValue}>{stats.pending}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={[styles.statCard, { borderLeftColor: '#2e7d32' }]}>
          <Text style={styles.statValue}>{stats.approved}</Text>
          <Text style={styles.statLabel}>Approved</Text>
        </View>
        <View style={[styles.statCard, { borderLeftColor: '#d32f2f' }]}>
          <Text style={styles.statValue}>{stats.rejected}</Text>
          <Text style={styles.statLabel}>Rejected</Text>
        </View>
      </View>

      {/* Search and Filter */}
      <View style={styles.filterContainer}>
        <View style={styles.searchWrapper}>
          <MaterialCommunityIcons name="magnify" size={20} color="#666" style={styles.searchIcon} />
          <Searchbar
            placeholder="Search by name, email, phone..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchBar}
            inputStyle={styles.searchInput}
            elevation={0}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterTabs}>
          {STATUS_OPTIONS.map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.filterTab,
                statusFilter === status && styles.filterTabActive
              ]}
              onPress={() => setStatusFilter(status)}
            >
              <Text style={[
                styles.filterTabText,
                statusFilter === status && styles.filterTabTextActive
              ]}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
                {status === 'all' && ` (${stats.total})`}
                {status === 'pending' && ` (${stats.pending})`}
                {status === 'reviewed' && ` (${stats.reviewed})`}
                {status === 'approved' && ` (${stats.approved})`}
                {status === 'rejected' && ` (${stats.rejected})`}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Table Header */}
      <View style={styles.tableHeader}>
        <Text style={styles.tableHeaderText}>Registrations ({filteredRegistrations.length})</Text>
        <TouchableOpacity style={styles.refreshBtn} onPress={onRefresh}>
          <MaterialCommunityIcons name="refresh" size={18} color="#1976d2" />
        </TouchableOpacity>
      </View>

      {/* Registrations List */}
      <ScrollView
        style={styles.tableContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1976d2']} />
        }
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#1976d2" />
            <Text style={styles.loadingText}>Loading registrations...</Text>
          </View>
        ) : filteredRegistrations.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="inbox-outline" size={48} color="#ccc" />
            <Text style={styles.emptyTitle}>No Registrations Found</Text>
            <Text style={styles.emptyText}>
              {searchQuery || statusFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'No registrations available yet'}
            </Text>
          </View>
        ) : (
          filteredRegistrations.map((registration) => (
            <RegistrationRow key={registration.id} registration={registration} />
          ))
        )}
      </ScrollView>

      {/* View Modal */}
      <ViewRegistrationModal />

      {/* Delete Confirmation Dialog */}
      <Portal>
        <Dialog visible={deleteDialogVisible} onDismiss={() => setDeleteDialogVisible(false)}>
          <Dialog.Title>Confirm Delete</Dialog.Title>
          <Dialog.Content>
            <Text>Are you sure you want to delete this registration? This action cannot be undone.</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDeleteDialogVisible(false)}>Cancel</Button>
            <Button onPress={handleDelete} textColor="#d32f2f">Delete</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      {/* Snackbar */}
      <Snackbar
        visible={snackbar.visible}
        onDismiss={() => setSnackbar({ ...snackbar, visible: false })}
        duration={3000}
        style={[
          styles.snackbar,
          snackbar.type === 'success' && styles.snackbarSuccess,
          snackbar.type === 'error' && styles.snackbarError,
        ]}
      >
        {snackbar.message}
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1976d2',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingTop: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Poppins_600SemiBold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.8)',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    gap: 6,
  },
  logoutText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Poppins_500Medium',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderLeftWidth: 3,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statValue: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: '#666',
  },
  filterContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginBottom: 12,
    borderRadius: 8,
    padding: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 12,
  },
  searchIcon: {
    marginLeft: 12,
  },
  searchBar: {
    flex: 1,
    backgroundColor: 'transparent',
    elevation: 0,
    height: 44,
  },
  searchInput: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
  },
  filterTabs: {
    flexDirection: 'row',
  },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#f5f5f5',
  },
  filterTabActive: {
    backgroundColor: '#1976d2',
  },
  filterTabText: {
    fontSize: 12,
    fontFamily: 'Poppins_500Medium',
    color: '#666',
  },
  filterTabTextActive: {
    color: '#fff',
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  tableHeaderText: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#333',
  },
  refreshBtn: {
    padding: 6,
  },
  tableContainer: {
    flex: 1,
    paddingHorizontal: 12,
  },
  tableRow: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  rowMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  rowInfo: {
    flex: 1,
    marginRight: 12,
  },
  rowName: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#333',
    marginBottom: 2,
  },
  rowEmail: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#666',
    marginBottom: 2,
  },
  rowPhone: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#999',
  },
  statusChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusChipText: {
    fontSize: 11,
    fontFamily: 'Poppins_600SemiBold',
  },
  rowActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 8,
  },
  actionIcon: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#999',
  },
  emptyContainer: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#666',
    marginTop: 12,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1976d2',
  },
  infoGrid: {
    gap: 8,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  infoLabel: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#666',
  },
  infoValue: {
    fontSize: 13,
    fontFamily: 'Poppins_500Medium',
    color: '#333',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  divider: {
    marginVertical: 16,
  },
  statusButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  statusBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
  },
  statusBtnText: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
  },
  snackbar: {
    backgroundColor: '#333',
  },
  snackbarSuccess: {
    backgroundColor: '#2e7d32',
  },
  snackbarError: {
    backgroundColor: '#d32f2f',
  },
});
