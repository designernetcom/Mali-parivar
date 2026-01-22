import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, ScrollView, FlatList } from 'react-native';
import { TextInput, HelperText, Checkbox, Text, Divider } from 'react-native-paper';
import { useFormContext, Controller } from 'react-hook-form';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Constituency Data
const PARLIAMENTARY_CONSTITUENCIES = [
  'Pune City',
  'Maval',
  'Baramati',
  'Shirur',
];

const MUNICIPAL_CORPORATIONS = [
  'Pune Municipal Corporation (PMC)',
  'Pimpri Chinchwad Municipal Corporation (PCMC)',
  'Municipal Council Baramati',
  'Municipal Council Daund',
  'Municipal Council Chakan',
  'Municipal Council Talegaon-Dabhade',
  'Municipal Council Shirur',
  'Municipal Council Indapur',
  'Municipal Council Bhor',
];

const ASSEMBLY_CONSTITUENCIES = {
  'Pune City Area': [
    'Kasba Peth',
    'Kothrud',
    'Parvati',
    'Pune Cantonment',
    'Shivajinagar',
    'Vadgaon Sheri',
    'Hadapsar',
  ],
  'Pimpri-Chinchwad Area': [
    'Chinchwad',
    'Pimpri',
    'Bhosari',
    'Maval',
  ],
  'Rural Pune': [
    'Ambegaon',
    'Baramati',
    'Bhor',
    'Daund',
    'Indapur',
    'Junnar',
    'Khadakwasla',
    'Khed Alandi',
    'Purandar',
    'Shirur',
  ],
  'Other': [
    'Panvel',
    'Karjat',
    'Uran',
  ],
};

// Flatten assembly constituencies for dropdown
const ALL_ASSEMBLY_CONSTITUENCIES = Object.entries(ASSEMBLY_CONSTITUENCIES).flatMap(
  ([area, constituencies]) => constituencies.map(name => ({ area, name }))
);

export default function AddressInfoStep() {
  const { control, formState: { errors }, watch, setValue } = useFormContext();
  const sameAsCurrent = watch('addressInfo.permanentAddress.sameAsCurrent');

  const [parliamentaryMenuVisible, setParliamentaryMenuVisible] = useState(false);
  const [municipalMenuVisible, setMunicipalMenuVisible] = useState(false);
  const [assemblyMenuVisible, setAssemblyMenuVisible] = useState(false);

  const handleSameAsCurrentChange = (value) => {
    setValue('addressInfo.permanentAddress.sameAsCurrent', value);
    if (value) {
      const currentAddress = watch('addressInfo.currentAddress');
      setValue('addressInfo.permanentAddress.houseNo', currentAddress.houseNo);
      setValue('addressInfo.permanentAddress.street', currentAddress.street);
      setValue('addressInfo.permanentAddress.area', currentAddress.area);
      setValue('addressInfo.permanentAddress.city', currentAddress.city);
      setValue('addressInfo.permanentAddress.state', currentAddress.state);
      setValue('addressInfo.permanentAddress.pincode', currentAddress.pincode);
      setValue('addressInfo.permanentAddress.landmark', currentAddress.landmark);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Current Address</Text>

      <Controller
        control={control}
        name="addressInfo.currentAddress.houseNo"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="House/Flat No. *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              error={!!errors?.addressInfo?.currentAddress?.houseNo}
              style={styles.input}
            />
            {errors?.addressInfo?.currentAddress?.houseNo && (
              <HelperText type="error">
                {errors.addressInfo.currentAddress.houseNo.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="addressInfo.currentAddress.street"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Street/Road *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              error={!!errors?.addressInfo?.currentAddress?.street}
              style={styles.input}
            />
            {errors?.addressInfo?.currentAddress?.street && (
              <HelperText type="error">
                {errors.addressInfo.currentAddress.street.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="addressInfo.currentAddress.area"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Area/Locality *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              error={!!errors?.addressInfo?.currentAddress?.area}
              style={styles.input}
            />
            {errors?.addressInfo?.currentAddress?.area && (
              <HelperText type="error">
                {errors.addressInfo.currentAddress.area.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="addressInfo.currentAddress.city"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="City *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              error={!!errors?.addressInfo?.currentAddress?.city}
              style={styles.input}
            />
            {errors?.addressInfo?.currentAddress?.city && (
              <HelperText type="error">
                {errors.addressInfo.currentAddress.city.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="addressInfo.currentAddress.state"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="State *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              error={!!errors?.addressInfo?.currentAddress?.state}
              style={styles.input}
            />
            {errors?.addressInfo?.currentAddress?.state && (
              <HelperText type="error">
                {errors.addressInfo.currentAddress.state.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="addressInfo.currentAddress.pincode"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Pincode *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              keyboardType="number-pad"
              maxLength={6}
              error={!!errors?.addressInfo?.currentAddress?.pincode}
              style={styles.input}
            />
            {errors?.addressInfo?.currentAddress?.pincode && (
              <HelperText type="error">
                {errors.addressInfo.currentAddress.pincode.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="addressInfo.currentAddress.landmark"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Landmark (Optional)"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            mode="outlined"
            style={styles.input}
          />
        )}
      />

      <Divider style={styles.divider} />

      <Text style={styles.sectionTitle}>Permanent Address</Text>

      <Controller
        control={control}
        name="addressInfo.permanentAddress.sameAsCurrent"
        render={({ field: { value } }) => (
          <View style={styles.checkboxContainer}>
            <Checkbox
              status={value ? 'checked' : 'unchecked'}
              onPress={() => handleSameAsCurrentChange(!value)}
            />
            <Text onPress={() => handleSameAsCurrentChange(!value)}>
              Same as Current Address
            </Text>
          </View>
        )}
      />

      {!sameAsCurrent && (
        <>
          <Controller
            control={control}
            name="addressInfo.permanentAddress.houseNo"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  label="House/Flat No. *"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  mode="outlined"
                  error={!!errors?.addressInfo?.permanentAddress?.houseNo}
                  style={styles.input}
                />
                {errors?.addressInfo?.permanentAddress?.houseNo && (
                  <HelperText type="error">
                    {errors.addressInfo.permanentAddress.houseNo.message}
                  </HelperText>
                )}
              </>
            )}
          />

          <Controller
            control={control}
            name="addressInfo.permanentAddress.street"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  label="Street/Road *"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  mode="outlined"
                  error={!!errors?.addressInfo?.permanentAddress?.street}
                  style={styles.input}
                />
                {errors?.addressInfo?.permanentAddress?.street && (
                  <HelperText type="error">
                    {errors.addressInfo.permanentAddress.street.message}
                  </HelperText>
                )}
              </>
            )}
          />

          <Controller
            control={control}
            name="addressInfo.permanentAddress.area"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  label="Area/Locality *"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  mode="outlined"
                  error={!!errors?.addressInfo?.permanentAddress?.area}
                  style={styles.input}
                />
                {errors?.addressInfo?.permanentAddress?.area && (
                  <HelperText type="error">
                    {errors.addressInfo.permanentAddress.area.message}
                  </HelperText>
                )}
              </>
            )}
          />

          <Controller
            control={control}
            name="addressInfo.permanentAddress.city"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  label="City *"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  mode="outlined"
                  error={!!errors?.addressInfo?.permanentAddress?.city}
                  style={styles.input}
                />
                {errors?.addressInfo?.permanentAddress?.city && (
                  <HelperText type="error">
                    {errors.addressInfo.permanentAddress.city.message}
                  </HelperText>
                )}
              </>
            )}
          />

          <Controller
            control={control}
            name="addressInfo.permanentAddress.state"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  label="State *"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  mode="outlined"
                  error={!!errors?.addressInfo?.permanentAddress?.state}
                  style={styles.input}
                />
                {errors?.addressInfo?.permanentAddress?.state && (
                  <HelperText type="error">
                    {errors.addressInfo.permanentAddress.state.message}
                  </HelperText>
                )}
              </>
            )}
          />

          <Controller
            control={control}
            name="addressInfo.permanentAddress.pincode"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <TextInput
                  label="Pincode *"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  mode="outlined"
                  keyboardType="number-pad"
                  maxLength={6}
                  error={!!errors?.addressInfo?.permanentAddress?.pincode}
                  style={styles.input}
                />
                {errors?.addressInfo?.permanentAddress?.pincode && (
                  <HelperText type="error">
                    {errors.addressInfo.permanentAddress.pincode.message}
                  </HelperText>
                )}
              </>
            )}
          />

          <Controller
            control={control}
            name="addressInfo.permanentAddress.landmark"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                label="Landmark (Optional)"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                mode="outlined"
                style={styles.input}
              />
            )}
          />
        </>
      )}

      <Divider style={styles.divider} />

      <Text style={styles.sectionTitle}>Constituency Details</Text>

      {/* Parliamentary Constituency Dropdown */}
      <Controller
        control={control}
        name="addressInfo.constituencyDetails.parliamentaryConstituency"
        render={({ field: { onChange, value } }) => (
          <View style={styles.input}>
            <TouchableOpacity
              onPress={() => setParliamentaryMenuVisible(true)}
              style={[
                styles.dropdownButton,
                errors?.addressInfo?.constituencyDetails?.parliamentaryConstituency && styles.dropdownButtonError
              ]}
            >
              <View style={styles.dropdownContent}>
                <View style={styles.dropdownLeft}>
                  <MaterialCommunityIcons name="office-building" size={20} color="#667eea" />
                  <Text style={value ? styles.dropdownTextSelected : styles.dropdownTextPlaceholder}>
                    {value || 'Select Parliamentary Constituency *'}
                  </Text>
                </View>
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={24}
                  color="#667eea"
                />
              </View>
            </TouchableOpacity>

            <Modal
              visible={parliamentaryMenuVisible}
              transparent={true}
              animationType="slide"
              onRequestClose={() => setParliamentaryMenuVisible(false)}
            >
              <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Select Parliamentary Constituency</Text>
                    <TouchableOpacity
                      onPress={() => setParliamentaryMenuVisible(false)}
                      style={styles.modalCloseButton}
                    >
                      <MaterialCommunityIcons name="close" size={24} color="#666" />
                    </TouchableOpacity>
                  </View>

                  <FlatList
                    data={PARLIAMENTARY_CONSTITUENCIES}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={styles.modalItem}
                        onPress={() => {
                          onChange(item);
                          setParliamentaryMenuVisible(false);
                        }}
                      >
                        <Text style={[
                          styles.modalItemText,
                          value === item && styles.modalItemTextSelected
                        ]}>
                          {item}
                        </Text>
                        {value === item && (
                          <MaterialCommunityIcons name="check-circle" size={20} color="#667eea" />
                        )}
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </View>
            </Modal>

            {errors?.addressInfo?.constituencyDetails?.parliamentaryConstituency && (
              <HelperText type="error">
                {errors.addressInfo.constituencyDetails.parliamentaryConstituency.message}
              </HelperText>
            )}
          </View>
        )}
      />

      {/* Municipal Corporation Dropdown */}
      <Controller
        control={control}
        name="addressInfo.constituencyDetails.municipalCorporation"
        render={({ field: { onChange, value } }) => (
          <View style={styles.input}>
            <TouchableOpacity
              onPress={() => setMunicipalMenuVisible(true)}
              style={[
                styles.dropdownButton,
                errors?.addressInfo?.constituencyDetails?.municipalCorporation && styles.dropdownButtonError
              ]}
            >
              <View style={styles.dropdownContent}>
                <View style={styles.dropdownLeft}>
                  <MaterialCommunityIcons name="city" size={20} color="#667eea" />
                  <Text style={value ? styles.dropdownTextSelected : styles.dropdownTextPlaceholder}>
                    {value || 'Select Municipal Corporation *'}
                  </Text>
                </View>
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={24}
                  color="#667eea"
                />
              </View>
            </TouchableOpacity>

            <Modal
              visible={municipalMenuVisible}
              transparent={true}
              animationType="slide"
              onRequestClose={() => setMunicipalMenuVisible(false)}
            >
              <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Select Municipal Corporation</Text>
                    <TouchableOpacity
                      onPress={() => setMunicipalMenuVisible(false)}
                      style={styles.modalCloseButton}
                    >
                      <MaterialCommunityIcons name="close" size={24} color="#666" />
                    </TouchableOpacity>
                  </View>

                  <FlatList
                    data={MUNICIPAL_CORPORATIONS}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={styles.modalItem}
                        onPress={() => {
                          onChange(item);
                          setMunicipalMenuVisible(false);
                        }}
                      >
                        <Text style={[
                          styles.modalItemText,
                          value === item && styles.modalItemTextSelected
                        ]}>
                          {item}
                        </Text>
                        {value === item && (
                          <MaterialCommunityIcons name="check-circle" size={20} color="#667eea" />
                        )}
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </View>
            </Modal>

            {errors?.addressInfo?.constituencyDetails?.municipalCorporation && (
              <HelperText type="error">
                {errors.addressInfo.constituencyDetails.municipalCorporation.message}
              </HelperText>
            )}
          </View>
        )}
      />

      {/* Assembly Constituency Dropdown */}
      <Controller
        control={control}
        name="addressInfo.constituencyDetails.assemblyConstituency"
        render={({ field: { onChange, value } }) => (
          <View style={styles.input}>
            <TouchableOpacity
              onPress={() => setAssemblyMenuVisible(true)}
              style={[
                styles.dropdownButton,
                errors?.addressInfo?.constituencyDetails?.assemblyConstituency && styles.dropdownButtonError
              ]}
            >
              <View style={styles.dropdownContent}>
                <View style={styles.dropdownLeft}>
                  <MaterialCommunityIcons name="account-group" size={20} color="#667eea" />
                  <Text style={value ? styles.dropdownTextSelected : styles.dropdownTextPlaceholder}>
                    {value || 'Select Assembly Constituency *'}
                  </Text>
                </View>
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={24}
                  color="#667eea"
                />
              </View>
            </TouchableOpacity>

            <Modal
              visible={assemblyMenuVisible}
              transparent={true}
              animationType="slide"
              onRequestClose={() => setAssemblyMenuVisible(false)}
            >
              <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Select Assembly Constituency</Text>
                    <TouchableOpacity
                      onPress={() => setAssemblyMenuVisible(false)}
                      style={styles.modalCloseButton}
                    >
                      <MaterialCommunityIcons name="close" size={24} color="#666" />
                    </TouchableOpacity>
                  </View>

                  <ScrollView>
                    {Object.entries(ASSEMBLY_CONSTITUENCIES).map(([area, constituencies]) => (
                      <View key={area}>
                        <View style={styles.groupHeader}>
                          <Text style={styles.groupHeaderText}>{area}</Text>
                        </View>
                        {constituencies.map((constituency) => (
                          <TouchableOpacity
                            key={constituency}
                            style={styles.modalItem}
                            onPress={() => {
                              onChange(constituency);
                              setAssemblyMenuVisible(false);
                            }}
                          >
                            <Text style={[
                              styles.modalItemText,
                              value === constituency && styles.modalItemTextSelected
                            ]}>
                              {constituency}
                            </Text>
                            {value === constituency && (
                              <MaterialCommunityIcons name="check-circle" size={20} color="#667eea" />
                            )}
                          </TouchableOpacity>
                        ))}
                      </View>
                    ))}
                  </ScrollView>
                </View>
              </View>
            </Modal>

            {errors?.addressInfo?.constituencyDetails?.assemblyConstituency && (
              <HelperText type="error">
                {errors.addressInfo.constituencyDetails.assemblyConstituency.message}
              </HelperText>
            )}
          </View>
        )}
      />

      {/* Ward Number */}
      <Controller
        control={control}
        name="addressInfo.constituencyDetails.wardNumber"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Ward Number (Optional)"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              keyboardType="number-pad"
              error={!!errors?.addressInfo?.constituencyDetails?.wardNumber}
              style={styles.input}
            />
            {errors?.addressInfo?.constituencyDetails?.wardNumber && (
              <HelperText type="error">
                {errors.addressInfo.constituencyDetails.wardNumber.message}
              </HelperText>
            )}
          </>
        )}
      />

      {/* Village Panchayat */}
      <Controller
        control={control}
        name="addressInfo.constituencyDetails.villagePanchayat"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Village Panchayat (Optional)"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            mode="outlined"
            style={styles.input}
          />
        )}
      />

      {/* Village */}
      <Controller
        control={control}
        name="addressInfo.constituencyDetails.village"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Village (Optional)"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            mode="outlined"
            style={styles.input}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  input: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
    marginTop: 8,
    marginBottom: 16,
    color: '#667eea',
  },
  divider: {
    marginVertical: 20,
    backgroundColor: '#e0e0e0',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  // Modern Dropdown Button Styles
  dropdownButton: {
    borderWidth: 2,
    borderColor: '#d0d7e6',
    borderRadius: 12,
    backgroundColor: '#fff',
    minHeight: 58,
    justifyContent: 'center',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dropdownButtonError: {
    borderColor: '#d32f2f',
  },
  dropdownContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dropdownLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  dropdownTextPlaceholder: {
    fontSize: 15,
    color: '#999',
    flex: 1,
  },
  dropdownTextSelected: {
    fontSize: 15,
    color: '#333',
    fontWeight: '600',
    flex: 1,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '70%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  modalCloseButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalItemText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  modalItemTextSelected: {
    color: '#667eea',
    fontWeight: '600',
  },
  groupHeader: {
    backgroundColor: '#f8f9ff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  groupHeaderText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#667eea',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
