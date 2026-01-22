import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, HelperText, Text } from 'react-native-paper';
import { useFormContext, Controller } from 'react-hook-form';

export default function IdentityDocumentsStep() {
  const { control, formState: { errors } } = useFormContext();

  return (
    <View style={styles.container}>
      <Text style={styles.note}>
        Please provide your identity documents. All fields are optional.
      </Text>

      <Controller
        control={control}
        name="identityDocuments.aadharNumber"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Aadhar Number (Optional)"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              keyboardType="number-pad"
              maxLength={12}
              placeholder="12-digit Aadhar number"
              error={!!errors?.identityDocuments?.aadharNumber}
              style={styles.input}
            />
            {errors?.identityDocuments?.aadharNumber && (
              <HelperText type="error">
                {errors.identityDocuments.aadharNumber.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="identityDocuments.voterIdNumber"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="Voter ID Number (Optional)"
              value={value}
              onChangeText={(text) => onChange(text.toUpperCase())}
              onBlur={onBlur}
              mode="outlined"
              autoCapitalize="characters"
              placeholder="Voter ID / EPIC number"
              error={!!errors?.identityDocuments?.voterIdNumber}
              style={styles.input}
            />
            {errors?.identityDocuments?.voterIdNumber && (
              <HelperText type="error">
                {errors.identityDocuments.voterIdNumber.message}
              </HelperText>
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="identityDocuments.panNumber"
        render={({ field: { onChange, onBlur, value } }) => (
          <>
            <TextInput
              label="PAN Number (Optional)"
              value={value}
              onChangeText={(text) => onChange(text.toUpperCase())}
              onBlur={onBlur}
              mode="outlined"
              autoCapitalize="characters"
              maxLength={10}
              placeholder="10-character PAN (ABCDE1234F)"
              error={!!errors?.identityDocuments?.panNumber}
              style={styles.input}
            />
            {errors?.identityDocuments?.panNumber && (
              <HelperText type="error">
                {errors.identityDocuments.panNumber.message}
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
  note: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    fontStyle: 'italic',
  },
});
