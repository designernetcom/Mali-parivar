import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

// Theme configuration matching the web app's color scheme
export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#667eea',           // Main purple - matches web gradient
    secondary: '#764ba2',         // Secondary purple - matches web gradient
    accent: '#f50057',
    background: '#f5f5f5',
    surface: '#ffffff',
    error: '#d32f2f',
    success: '#2e7d32',
    warning: '#ed6c02',
    info: '#0288d1',
    text: '#000000',
    onSurface: '#000000',
    onPrimary: '#ffffff',
    disabled: '#9e9e9e',
    placeholder: '#757575',
    backdrop: 'rgba(0, 0, 0, 0.5)',
    notification: '#f50057',
  },
  fonts: {
    ...DefaultTheme.fonts,
    regular: {
      fontFamily: 'System',
      fontWeight: '400',
    },
    medium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    bold: {
      fontFamily: 'System',
      fontWeight: '700',
    },
  },
  roundness: 8,
};

export default theme;
