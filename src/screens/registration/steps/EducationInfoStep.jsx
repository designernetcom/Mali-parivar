import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, HelperText } from 'react-native-paper';
import { useFormContext, Controller } from 'react-hook-form';
import ModernDropdown from '../../../components/ModernDropdown';

const QUALIFICATION_OPTIONS = [
  'Below 10th',
  '10th Pass',
  '12th Pass',
  'Diploma',
  'Graduate (Bachelor)',
  'Post Graduate (Master)',
  'Doctorate (PhD)',
  'Other',
];

export default function EducationInfoStep() {
  const { control, formState: { errors } } = useFormContext();

  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="educationInfo.highestQualification"
        render={({ field: { onChange, value } }) => (
          <ModernDropdown
            value={value}
            onChange={onChange}
            options={QUALIFICATION_OPTIONS}
            placeholder="Select Highest Qualification (Optional)"
            icon="school"
            error={!!errors?.educationInfo?.highestQualification}
            errorMessage={errors?.educationInfo?.highestQualification?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="educationInfo.fieldOfStudy"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Field of Study (Optional)"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            mode="outlined"
            placeholder="e.g., Engineering, Arts, Commerce"
            style={styles.input}
          />
        )}
      />

      <Controller
        control={control}
        name="educationInfo.institutionName"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label="Institution / University Name (Optional)"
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
        name="educationInfo.yearOfPassing"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Year of Passing (Optional)"
              value={value?.toString()}
              onChangeText={(text) => onChange(text ? parseInt(text, 10) : '')}
              onBlur={onBlur}
              mode="outlined"
              keyboardType="number-pad"
              maxLength={4}
              error={!!errors?.educationInfo?.yearOfPassing}
              style={styles.input}
            />
            {errors?.educationInfo?.yearOfPassing && (
              <HelperText type="error">
                {errors.educationInfo.yearOfPassing.message}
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
