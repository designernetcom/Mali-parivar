import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { Text, Snackbar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFonts, Poppins_400Regular, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  personalInfoSchema,
  addressInfoSchema,
  educationInfoSchema,
  professionalInfoSchema,
  identityDocumentsSchema,
  familyInfoSchema,
} from '../../utils/validation/schemas';
import PersonalInfoStep from './steps/PersonalInfoStep';
import AddressInfoStep from './steps/AddressInfoStep';
import EducationInfoStep from './steps/EducationInfoStep';
import ProfessionalInfoStep from './steps/ProfessionalInfoStep';
import IdentityDocumentsStep from './steps/IdentityDocumentsStep';
import FamilyInfoStep from './steps/FamilyInfoStep';
import { createRegistration } from '../../services/api/registrationService';

const STEPS = [
  {
    title: 'Personal Information',
    icon: 'account',
    component: PersonalInfoStep,
    schema: personalInfoSchema
  },
  {
    title: 'Address Details',
    icon: 'home-city',
    component: AddressInfoStep,
    schema: addressInfoSchema
  },
  {
    title: 'Education',
    icon: 'school',
    component: EducationInfoStep,
    schema: educationInfoSchema
  },
  {
    title: 'Professional',
    icon: 'briefcase',
    component: ProfessionalInfoStep,
    schema: professionalInfoSchema
  },
  {
    title: 'Documents',
    icon: 'file-document',
    component: IdentityDocumentsStep,
    schema: identityDocumentsSchema
  },
  {
    title: 'Family',
    icon: 'account-group',
    component: FamilyInfoStep,
    schema: familyInfoSchema
  },
];

export default function RegistrationScreen({ navigation }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [snackbar, setSnackbar] = useState({ visible: false, message: '' });
  const [loading, setLoading] = useState(false);

  let [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  const methods = useForm({
    resolver: yupResolver(STEPS[currentStep].schema),
    mode: 'onChange',
    defaultValues: {
      personalInfo: {},
      addressInfo: {
        currentAddress: {},
        permanentAddress: { sameAsCurrent: false },
        constituencyDetails: {},
      },
      educationInfo: {},
      professionalInfo: {},
      identityDocuments: {},
      familyMembers: [],
      metadata: {
        status: 'pending',
        submittedAt: null,
      },
    },
  });

  const { trigger } = methods;

  if (!fontsLoaded) {
    return null;
  }

  const progress = ((currentStep + 1) / STEPS.length) * 100;
  const isLastStep = currentStep === STEPS.length - 1;
  const isFirstStep = currentStep === 0;

  const handleNext = async () => {
    const isValid = await trigger();

    if (isValid) {
      if (isLastStep) {
        await handleFormSubmit();
      } else {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleBack = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFormSubmit = async () => {
    try {
      setLoading(true);
      const formData = methods.getValues();

      formData.metadata = {
        status: 'pending',
        submittedAt: new Date().toISOString(),
      };

      await createRegistration(formData);

      setSnackbar({
        visible: true,
        message: 'Registration submitted successfully!',
      });

      setTimeout(() => {
        navigation.navigate('Home');
      }, 2000);
    } catch (error) {
      console.error('Registration error:', error);
      setSnackbar({
        visible: true,
        message: error.message || 'Failed to submit registration',
      });
    } finally {
      setLoading(false);
    }
  };

  const CurrentStepComponent = STEPS[currentStep].component;

  return (
    <View style={styles.container}>
      {/* Gradient Background Header */}
      {/* <LinearGradient
        colors={['#667eea', '#764ba2', '#f093fb']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Registration</Text>
          <Text style={styles.headerSubtitle}>Complete your profile</Text>
        </View>
      </LinearGradient> */}

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={80}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Modern Progress Card */}
          <View style={styles.progressCard}>
            <LinearGradient
              colors={['#ffffff', '#f8f9ff']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.progressGradient}
            >
              {/* Step Info with Icons */}
              <View style={styles.progressHeader}>
                <View style={styles.stepInfoContainer}>
                  <View style={styles.stepIconWrapper}>
                    <LinearGradient
                      colors={['#667eea', '#764ba2']}
                      style={styles.stepIconGradient}
                    >
                      <MaterialCommunityIcons
                        name={STEPS[currentStep].icon}
                        size={20}
                        color="#fff"
                      />
                    </LinearGradient>
                  </View>
                  <View style={styles.stepInfo}>
                    <Text style={styles.stepLabel}>Step {currentStep + 1} of {STEPS.length}</Text>
                    <Text style={styles.stepName}>{STEPS[currentStep].title}</Text>
                  </View>
                </View>
                {/* <View style={styles.percentageCircle}>
                  <Text style={styles.percentageText}>{Math.round(progress)}%</Text>
                </View> */}
              </View>

              {/* Animated Progress Bar */}
              <View style={styles.progressBarWrapper}>
                <View style={styles.progressBarTrack}>
                  <LinearGradient
                    colors={['#667eea', '#764ba2', '#f093fb']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.progressBarFill, { width: `${progress}%` }]}
                  >
                    <View style={styles.progressShine} />
                  </LinearGradient>
                </View>
              </View>

              {/* Modern Step Indicators */}
              <View style={styles.stepIndicators}>
                {STEPS.map((step, index) => (
                  <View key={index} style={styles.stepIndicatorWrapper}>
                    <View style={styles.stepIndicatorItem}>
                      <View
                        style={[
                          styles.stepDot,
                          index < currentStep && styles.stepDotCompleted,
                          index === currentStep && styles.stepDotCurrent,
                        ]}
                      >
                        {index < currentStep ? (
                          <LinearGradient
                            colors={['#4caf50', '#45a049']}
                            style={styles.stepDotCompletedGradient}
                          >
                            <MaterialCommunityIcons name="check-bold" size={14} color="#fff" />
                          </LinearGradient>
                        ) : index === currentStep ? (
                          <LinearGradient
                            colors={['#667eea', '#764ba2']}
                            style={styles.stepDotCurrentGradient}
                          >
                            <MaterialCommunityIcons name={step.icon} size={14} color="#fff" />
                          </LinearGradient>
                        ) : (
                          <View style={styles.stepDotInactive}>
                            <Text style={styles.stepDotNumber}>{index + 1}</Text>
                          </View>
                        )}
                      </View>
                      {index < STEPS.length - 1 && (
                        <View
                          style={[
                            styles.stepConnector,
                            index < currentStep && styles.stepConnectorCompleted,
                          ]}
                        />
                      )}
                    </View>
                    <Text style={[
                      styles.stepLabel,
                      index === currentStep && styles.stepLabelActive,
                    ]} numberOfLines={1}>
                      {step.title.split(' ')[0]}
                    </Text>
                  </View>
                ))}
              </View>
            </LinearGradient>
          </View>

          {/* Modern Form Card */}
          <View style={styles.formCardWrapper}>
            <LinearGradient
              colors={['#ffffff', '#fafbff']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={styles.formCard}
            >
              <View style={styles.formContent}>
                <FormProvider {...methods}>
                  <CurrentStepComponent />
                </FormProvider>
              </View>
            </LinearGradient>
          </View>

          {/* Modern Navigation Buttons */}
          <View style={styles.buttonContainer}>
            {!isFirstStep && (
              <TouchableOpacity
                onPress={handleBack}
                style={styles.backButton}
                activeOpacity={0.7}
              >
                <View style={styles.backButtonContent}>
                  <MaterialCommunityIcons name="arrow-left" size={22} color="#667eea" />
                  <Text style={styles.backButtonText}>Back</Text>
                </View>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={handleNext}
              disabled={loading}
              style={[styles.nextButtonWrapper, isFirstStep && styles.nextButtonFull]}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#667eea', '#764ba2', '#f093fb']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.nextButton}
              >
                <View style={styles.nextButtonContent}>
                  {loading ? (
                    <Text style={styles.nextButtonText}>Submitting...</Text>
                  ) : (
                    <>
                      <Text style={styles.nextButtonText}>
                        {isLastStep ? 'Submit Registration' : 'Continue'}
                      </Text>
                      <MaterialCommunityIcons
                        name={isLastStep ? 'check-circle' : 'arrow-right'}
                        size={22}
                        color="#fff"
                      />
                    </>
                  )}
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Modern Help Card */}
          <LinearGradient
            colors={['#e3f2fd', '#f0f4ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.helpCard}
          >
            <View style={styles.helpIconWrapper}>
              <MaterialCommunityIcons name="lightbulb-on-outline" size={22} color="#667eea" />
            </View>
            <Text style={styles.helpText}>
              Fill in all required fields marked with * to proceed to the next step
            </Text>
          </LinearGradient>
      </ScrollView>

      <Snackbar
        visible={snackbar.visible}
        onDismiss={() => setSnackbar({ ...snackbar, visible: false })}
        duration={3000}
        style={styles.snackbar}
      >
        {snackbar.message}
      </Snackbar>
    </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4ff',
  },
  headerGradient: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'Poppins_700Bold',
    color: '#fff',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  headerSubtitle: {
    fontSize: 15,
    fontFamily: 'Poppins_400Regular',
    color: 'rgba(255,255,255,0.9)',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    marginTop: -20,
  },
  progressCard: {
    borderRadius: 24,
    marginBottom: 20,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  progressGradient: {
    borderRadius: 24,
    padding: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  stepIconWrapper: {
    marginRight: 12,
  },
  stepIconGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  stepInfo: {
    flex: 1,
  },
  stepLabel: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: '#999',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  stepLabelActive: {
    color: '#667eea',
    fontFamily: 'Poppins_600SemiBold',
  },
  stepName: {
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
    color: '#333',
  },
  percentageCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#f0f4ff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#667eea',
  },
  percentageText: {
    fontSize: 16,
    fontFamily: 'Poppins_700Bold',
    color: '#667eea',
  },
  progressBarWrapper: {
    marginBottom: 24,
  },
  progressBarTrack: {
    height: 10,
    backgroundColor: '#e8ecf4',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 5,
    position: 'relative',
  },
  progressShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 5,
  },
  stepIndicators: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stepIndicatorWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  stepIndicatorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  stepDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepDotCompletedGradient: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4caf50',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  stepDotCurrentGradient: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  stepDotInactive: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e8ecf4',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#d0d7e6',
  },
  stepDotNumber: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: '#a0a8b8',
  },
  stepConnector: {
    flex: 1,
    height: 2,
    backgroundColor: '#d0d7e6',
    marginHorizontal: 6,
  },
  stepConnectorCompleted: {
    backgroundColor: '#4caf50',
  },
  formCardWrapper: {
    borderRadius: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  formCard: {
    borderRadius: 24,
    padding: 24,
  },
  formContent: {
    gap: 18,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 20,
  },
  backButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#667eea',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  backButtonContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 10,
  },
  backButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#667eea',
  },
  nextButtonWrapper: {
    flex: 1,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  nextButtonFull: {
    flex: 1,
  },
  nextButton: {
    borderRadius: 18,
  },
  nextButtonContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 10,
  },
  nextButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#fff',
    letterSpacing: 0.3,
  },
  helpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 18,
    gap: 14,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  helpIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(102, 126, 234, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  helpText: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#5569d1',
    lineHeight: 20,
  },
  snackbar: {
    backgroundColor: '#333',
  },
});
