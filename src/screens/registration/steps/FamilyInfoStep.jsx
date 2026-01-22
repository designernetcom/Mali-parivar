import React, { useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { TextInput, HelperText, Button, Card, Title, Text, IconButton } from 'react-native-paper';
import { useFormContext, Controller, useFieldArray } from 'react-hook-form';
import DateTimePicker from '@react-native-community/datetimepicker';
import ModernDropdown from '../../../components/ModernDropdown';

const RELATIONSHIPS = ['Spouse', 'Father', 'Mother', 'Son', 'Daughter', 'Brother', 'Sister', 'Other'];

export default function FamilyInfoStep() {
  const { control, formState: { errors } } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'familyMembers',
  });

  const addFamilyMember = () => {
    append({
      name: '',
      relationship: '',
      dateOfBirth: null,
      occupation: '',
      phoneNumber: '',
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.note}>
        Add your family members (optional). This helps us maintain accurate family records.
      </Text>

      {fields.length === 0 && (
        <Text style={styles.emptyText}>No family members added yet.</Text>
      )}

      {fields.map((field, index) => (
        <FamilyMemberCard
          key={field.id}
          index={index}
          control={control}
          errors={errors}
          onRemove={() => remove(index)}
        />
      ))}

      <Button
        mode="outlined"
        onPress={addFamilyMember}
        icon="plus"
        style={styles.addButton}
      >
        Add Family Member
      </Button>
    </View>
  );
}

function FamilyMemberCard({ index, control, errors, onRemove }) {
  const [showDatePicker, setShowDatePicker] = useState(false);

  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.cardHeader}>
          <Title style={styles.cardTitle}>Family Member {index + 1}</Title>
          <IconButton
            icon="delete"
            size={20}
            onPress={onRemove}
          />
        </View>

        <Controller
          control={control}
          name={`familyMembers.${index}.name`}
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <TextInput
                label="Full Name *"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                mode="outlined"
                error={!!errors?.familyMembers?.[index]?.name}
                style={styles.input}
              />
              {errors?.familyMembers?.[index]?.name && (
                <HelperText type="error">
                  {errors.familyMembers[index].name.message}
                </HelperText>
              )}
            </>
          )}
        />

        <Controller
          control={control}
          name={`familyMembers.${index}.relationship`}
          render={({ field: { onChange, value } }) => (
            <ModernDropdown
              value={value}
              onChange={onChange}
              options={RELATIONSHIPS}
              placeholder="Select Relationship *"
              icon="account-supervisor"
              error={!!errors?.familyMembers?.[index]?.relationship}
              errorMessage={errors?.familyMembers?.[index]?.relationship?.message}
            />
          )}
        />

        <Controller
          control={control}
          name={`familyMembers.${index}.dateOfBirth`}
          render={({ field: { onChange, value } }) => (
            <>
              <Button
                mode="outlined"
                onPress={() => setShowDatePicker(true)}
                style={styles.dateButton}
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
              {errors?.familyMembers?.[index]?.dateOfBirth && (
                <HelperText type="error">
                  {errors.familyMembers[index].dateOfBirth.message}
                </HelperText>
              )}
            </>
          )}
        />

        <Controller
          control={control}
          name={`familyMembers.${index}.occupation`}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label="Occupation (Optional)"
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
          name={`familyMembers.${index}.phoneNumber`}
          render={({ field: { onChange, onBlur, value } }) => (
            <>
              <TextInput
                label="Phone Number (Optional)"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                mode="outlined"
                keyboardType="phone-pad"
                maxLength={10}
                error={!!errors?.familyMembers?.[index]?.phoneNumber}
                style={styles.input}
              />
              {errors?.familyMembers?.[index]?.phoneNumber && (
                <HelperText type="error">
                  {errors.familyMembers[index].phoneNumber.message}
                </HelperText>
              )}
            </>
          )}
        />
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  note: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    fontStyle: 'italic',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginVertical: 16,
  },
  card: {
    marginBottom: 16,
    backgroundColor: '#f9f9f9',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    color: '#667eea',
  },
  input: {
    marginBottom: 8,
  },
  dateButton: {
    marginBottom: 8,
  },
  addButton: {
    marginTop: 8,
  },
});
