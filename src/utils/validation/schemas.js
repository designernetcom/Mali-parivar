import * as yup from 'yup';
import { subYears } from 'date-fns';

// Helper: Check if user is 18+ years old
const eighteenYearsAgo = subYears(new Date(), 18);

// Step 1: Personal Information Schema
export const personalInfoSchema = yup.object({
  personalInfo: yup.object({
    firstName: yup
      .string()
      .required('First name is required')
      .min(2, 'First name must be at least 2 characters')
      .max(50, 'First name must be at most 50 characters')
      .matches(/^[a-zA-Z\s]+$/, 'First name must contain only letters'),
    middleName: yup
      .string()
      .max(50, 'Middle name must be at most 50 characters')
      .matches(/^[a-zA-Z\s]*$/, 'Middle name must contain only letters'),
    lastName: yup
      .string()
      .required('Last name is required')
      .min(2, 'Last name must be at least 2 characters')
      .max(50, 'Last name must be at most 50 characters')
      .matches(/^[a-zA-Z\s]+$/, 'Last name must contain only letters'),
    dateOfBirth: yup
      .date()
      .required('Date of birth is required')
      .max(eighteenYearsAgo, 'You must be at least 18 years old')
      .typeError('Please enter a valid date'),
    gender: yup
      .string()
      .required('Gender is required')
      .oneOf(['Male', 'Female', 'Other'], 'Please select a valid gender'),
    email: yup
      .string()
      .required('Email is required')
      .email('Please enter a valid email address')
      .lowercase(),
    phoneNumber: yup
      .string()
      .required('Phone number is required')
      .matches(/^[0-9]{10}$/, 'Phone number must be exactly 10 digits'),
    bloodGroup: yup
      .string()
      .oneOf(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', ''], 'Please select a valid blood group'),
    hobby: yup.string(),
  }),
});

// Step 2: Address Information Schema
export const addressInfoSchema = yup.object({
  addressInfo: yup.object({
    currentAddress: yup.object({
      houseNo: yup.string().required('House number is required'),
      street: yup.string().required('Street is required'),
      area: yup.string().required('Area is required'),
      city: yup.string().required('City is required'),
      state: yup.string().required('State is required'),
      pincode: yup
        .string()
        .required('Pincode is required')
        .matches(/^[0-9]{6}$/, 'Pincode must be exactly 6 digits'),
      landmark: yup.string(),
    }),
    permanentAddress: yup.object({
      sameAsCurrent: yup.boolean(),
      houseNo: yup.string().when('sameAsCurrent', {
        is: false,
        then: (schema) => schema.required('House number is required'),
        otherwise: (schema) => schema,
      }),
      street: yup.string().when('sameAsCurrent', {
        is: false,
        then: (schema) => schema.required('Street is required'),
        otherwise: (schema) => schema,
      }),
      area: yup.string().when('sameAsCurrent', {
        is: false,
        then: (schema) => schema.required('Area is required'),
        otherwise: (schema) => schema,
      }),
      city: yup.string().when('sameAsCurrent', {
        is: false,
        then: (schema) => schema.required('City is required'),
        otherwise: (schema) => schema,
      }),
      state: yup.string().when('sameAsCurrent', {
        is: false,
        then: (schema) => schema.required('State is required'),
        otherwise: (schema) => schema,
      }),
      pincode: yup.string().when('sameAsCurrent', {
        is: false,
        then: (schema) =>
          schema
            .required('Pincode is required')
            .matches(/^[0-9]{6}$/, 'Pincode must be exactly 6 digits'),
        otherwise: (schema) => schema,
      }),
      landmark: yup.string(),
    }),
    constituencyDetails: yup.object({
      parliamentaryConstituency: yup
        .string()
        .required('Parliamentary constituency is required')
        .oneOf(
          ['Pune City', 'Maval', 'Baramati', 'Shirur'],
          'Please select a valid parliamentary constituency'
        ),
      municipalCorporation: yup
        .string()
        .required('Municipal corporation is required')
        .oneOf(
          [
            'Pune Municipal Corporation (PMC)',
            'Pimpri Chinchwad Municipal Corporation (PCMC)',
            'Municipal Council Baramati',
            'Municipal Council Daund',
            'Municipal Council Chakan',
            'Municipal Council Talegaon-Dabhade',
            'Municipal Council Shirur',
            'Municipal Council Indapur',
            'Municipal Council Bhor',
          ],
          'Please select a valid municipal corporation'
        ),
      assemblyConstituency: yup
        .string()
        .required('Assembly constituency is required')
        .oneOf(
          [
            'Kasba Peth', 'Kothrud', 'Parvati', 'Pune Cantonment', 'Shivajinagar', 'Vadgaon Sheri', 'Hadapsar',
            'Chinchwad', 'Pimpri', 'Bhosari', 'Maval',
            'Ambegaon', 'Baramati', 'Bhor', 'Daund', 'Indapur', 'Junnar',
            'Khadakwasla', 'Khed Alandi', 'Purandar', 'Shirur',
            'Panvel', 'Karjat', 'Uran',
          ],
          'Please select a valid assembly constituency'
        ),
      wardNumber: yup
        .string()
        .matches(/^[0-9]*$/, 'Ward number must contain only digits'),
      villagePanchayat: yup.string(),
      village: yup.string(),
    }),
  }),
});

// Step 3: Education Information Schema
export const educationInfoSchema = yup.object({
  educationInfo: yup.object({
    highestQualification: yup
      .string()
      .oneOf(
        ['Below 10th', '10th Pass', '12th Pass', 'Diploma', 'Graduate (Bachelor)', 'Post Graduate (Master)', 'Doctorate (PhD)', 'Other', ''],
        'Please select a valid qualification'
      ),
    fieldOfStudy: yup.string(),
    institutionName: yup.string(),
    yearOfPassing: yup
      .number()
      .positive('Year must be positive')
      .integer('Year must be an integer')
      .min(1950, 'Year must be 1950 or later')
      .max(new Date().getFullYear(), `Year cannot be later than ${new Date().getFullYear()}`)
      .typeError('Please enter a valid year')
      .nullable()
      .transform((value, originalValue) => (originalValue === '' ? null : value)),
  }),
});

// Step 4: Professional Information Schema
export const professionalInfoSchema = yup.object({
  professionalInfo: yup.object({
    occupation: yup
      .string()
      .oneOf(
        ['Government Employee', 'Private Employee', 'Self-Employed / Business', 'Farmer', 'Student', 'Homemaker', 'Retired', 'Unemployed', 'Other', ''],
        'Please select a valid occupation'
      ),
    organizationName: yup.string(),
    designation: yup.string(),
    yearsOfExperience: yup
      .number()
      .positive('Years of experience must be positive')
      .integer('Years of experience must be an integer')
      .max(60, 'Years of experience seems too high')
      .typeError('Please enter a valid number')
      .nullable()
      .transform((value, originalValue) => (originalValue === '' ? null : value)),
    monthlyIncome: yup
      .string()
      .oneOf(['<20k', '20k-50k', '50k-1L', '>1L', ''], 'Please select a valid income range'),
  }),
});

// Step 5: Identity Documents Schema
export const identityDocumentsSchema = yup.object({
  identityDocuments: yup.object({
    aadharNumber: yup
      .string()
      .nullable()
      .notRequired()
      .transform((value, originalValue) => originalValue === '' ? null : value)
      .test('aadhar-format', 'Aadhar number must be exactly 12 digits', function(value) {
        if (!value) return true;
        return /^[0-9]{12}$/.test(value);
      }),
    voterIdNumber: yup
      .string()
      .nullable()
      .notRequired()
      .transform((value, originalValue) => originalValue === '' ? null : value)
      .test('voter-id-format', 'Voter ID must be 5-20 uppercase letters and numbers', function(value) {
        if (!value) return true;
        return /^[A-Z0-9]{5,20}$/.test(value);
      }),
    panNumber: yup
      .string()
      .nullable()
      .notRequired()
      .transform((value, originalValue) => originalValue === '' ? null : value)
      .test('pan-format', 'PAN must be in format: ABCDE1234F (5 letters, 4 digits, 1 letter)', function(value) {
        if (!value) return true;
        return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value);
      })
      .uppercase(),
  }),
});

// Step 6: Meeting Confirmation Schema (Optional - hidden from frontend)
export const meetingConfirmationSchema = yup.object({
  meetingConfirmation: yup.object({
    willingToAttend: yup
      .boolean()
      .nullable()
      .notRequired()
      .typeError('Please select yes or no'),
    preferredDateTime: yup.date().nullable().notRequired(),
    additionalNotes: yup.string().max(500, 'Additional notes must be at most 500 characters'),
  }),
});

// Step 7: Family Information Schema
export const familyInfoSchema = yup.object({
  familyMembers: yup.array().of(
    yup.object({
      name: yup
        .string()
        .required('Name is required')
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must be at most 100 characters'),
      relationship: yup
        .string()
        .required('Relationship is required')
        .oneOf(
          ['Spouse', 'Father', 'Mother', 'Son', 'Daughter', 'Brother', 'Sister', 'Other'],
          'Please select a valid relationship'
        ),
      dateOfBirth: yup
        .date()
        .required('Date of birth is required')
        .max(new Date(), 'Date of birth cannot be in the future')
        .typeError('Please enter a valid date'),
      occupation: yup.string(),
      phoneNumber: yup
        .string()
        .matches(/^[0-9]{10}$/, 'Phone number must be exactly 10 digits')
        .nullable()
        .notRequired()
        .transform((value, originalValue) => originalValue === '' ? null : value),
    })
  ),
});

// Combined schema for complete form (used for final submission)
export const completeFormSchema = yup.object({
  ...personalInfoSchema.fields,
  ...addressInfoSchema.fields,
  ...educationInfoSchema.fields,
  ...professionalInfoSchema.fields,
  ...identityDocumentsSchema.fields,
  ...familyInfoSchema.fields,
});

// Export individual step schemas array for easy iteration
export const stepSchemas = [
  personalInfoSchema,
  addressInfoSchema,
  educationInfoSchema,
  professionalInfoSchema,
  identityDocumentsSchema,
  familyInfoSchema,
];
