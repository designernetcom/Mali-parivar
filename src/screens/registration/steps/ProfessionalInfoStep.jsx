import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, HelperText } from 'react-native-paper';
import { useFormContext, Controller } from 'react-hook-form';
import ModernDropdown from '../../../components/ModernDropdown';

const OCCUPATION_OPTIONS = [
  'Government Employee',
  'Private Employee',
  'Self-Employed / Business',
  'Farmer',
  'Student',
  'Homemaker',
  'Retired',
  'Unemployed',
  'Other',
];

const INCOME_RANGES = ['<20k', '20k-50k', '50k-1L', '>1L'];

export default function ProfessionalInfoStep() {
  const { control, formState: { errors } } = useFormContext();

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="professionalInfo.occupation"
        render={({ field: { onChange, value } }) => (
          <ModernDropdown
            value={value}
            onChange={onChange}
            options={OCCUPATION_OPTIONS}
            placeholder="Select Occupation (Optional)"
            icon="briefcase"
            error={!!errors?.professionalInfo?.occupation}
            errorMessage={errors?.professionalInfo?.occupation?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="professionalInfo.organizationName"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Organization / Company Name (Optional)"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            mode="outlined"
            style={styles.input}
          />
        )}
      />

      <Controller
        control={control}
        name="professionalInfo.designation"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Designation / Position (Optional)"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            mode="outlined"
            style={styles.input}
          />
        )}
      />

      <Controller
        control={control}
        name="professionalInfo.yearsOfExperience"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Years of Experience (Optional)"
              value={value?.toString()}
              onChangeText={(text) => onChange(text ? parseInt(text, 10) : '')}
              onBlur={onBlur}
              mode="outlined"
              keyboardType="number-pad"
              maxLength={2}
              error={!!errors?.professionalInfo?.yearsOfExperience}
              style={styles.input}
            />
            {errors?.professionalInfo?.yearsOfExperience && (
              <HelperText type="error">
                {errors.professionalInfo.yearsOfExperience.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="professionalInfo.monthlyIncome"
        render={({ field: { onChange, value } }) => (
          <ModernDropdown
            value={value}
            onChange={onChange}
            options={INCOME_RANGES}
            placeholder="Select Monthly Income (Optional)"
            icon="currency-inr"
            error={!!errors?.professionalInfo?.monthlyIncome}
            errorMessage={errors?.professionalInfo?.monthlyIncome?.message}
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
    marginBottom: 8,
  },
});
