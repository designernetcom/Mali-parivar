import React, { useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { TextInput, HelperText, Button } from 'react-native-paper';
import { useFormContext, Controller } from 'react-hook-form';
import DateTimePicker from '@react-native-community/datetimepicker';
import ModernDropdown from '../../../components/ModernDropdown';

const GENDER_OPTIONS = ['Male', 'Female', 'Other'];
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function PersonalInfoStep() {
  const { control, formState: { errors } } = useFormContext();
  const [showDatePicker, setShowDatePicker] = useState(false);

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="personalInfo.firstName"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="First Name *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              error={!!errors?.personalInfo?.firstName}
              style={styles.input}
            />
            {errors?.personalInfo?.firstName && (
              <HelperText type="error">
                {errors.personalInfo.firstName.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="personalInfo.middleName"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Middle Name"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              error={!!errors?.personalInfo?.middleName}
              style={styles.input}
            />
            {errors?.personalInfo?.middleName && (
              <HelperText type="error">
                {errors.personalInfo.middleName.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="personalInfo.lastName"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Last Name *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              error={!!errors?.personalInfo?.lastName}
              style={styles.input}
            />
            {errors?.personalInfo?.lastName && (
              <HelperText type="error">
                {errors.personalInfo.lastName.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="personalInfo.dateOfBirth"
        render={({ field: { onChange, value } }) => (
          <>
            <Button
              mode="outlined"
              onPress={() => setShowDatePicker(true)}
              style={styles.input}
              icon="calendar"
            >
              {value ? new Date(value).toLocaleDateString() : 'Select Date of Birth *'}
            </Button>
            {showDatePicker && (
              <DateTimePicker
                value={value ? new Date(value) : new Date()}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={(event, selectedDate) => {
                  setShowDatePicker(Platform.OS === 'ios');
                  if (selectedDate) {
                    onChange(selectedDate);
                  }
                }}
                maximumDate={new Date()}
              />
            )}
            {errors?.personalInfo?.dateOfBirth && (
              <HelperText type="error">
                {errors.personalInfo.dateOfBirth.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="personalInfo.gender"
        render={({ field: { onChange, value } }) => (
          <ModernDropdown
            value={value}
            onChange={onChange}
            options={GENDER_OPTIONS}
            placeholder="Select Gender *"
            icon="gender-male-female"
            error={!!errors?.personalInfo?.gender}
            errorMessage={errors?.personalInfo?.gender?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="personalInfo.email"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Email *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              keyboardType="email-address"
              autoCapitalize="none"
              error={!!errors?.personalInfo?.email}
              style={styles.input}
            />
            {errors?.personalInfo?.email && (
              <HelperText type="error">
                {errors.personalInfo.email.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="personalInfo.phoneNumber"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Phone Number *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              keyboardType="phone-pad"
              maxLength={10}
              error={!!errors?.personalInfo?.phoneNumber}
              style={styles.input}
            />
            {errors?.personalInfo?.phoneNumber && (
              <HelperText type="error">
                {errors.personalInfo.phoneNumber.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="personalInfo.bloodGroup"
        render={({ field: { onChange, value } }) => (
          <ModernDropdown
            value={value}
            onChange={onChange}
            options={BLOOD_GROUPS}
            placeholder="Select Blood Group (Optional)"
            icon="water"
            error={!!errors?.personalInfo?.bloodGroup}
            errorMessage={errors?.personalInfo?.bloodGroup?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="personalInfo.hobby"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Hobby"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              error={!!errors?.personalInfo?.hobby}
              style={styles.input}
            />
            {errors?.personalInfo?.hobby && (
              <HelperText type="error">
                {errors.personalInfo.hobby.message}
              </HelperText>
            )}
          </>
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
    marginBottom: 8,
  },
});
