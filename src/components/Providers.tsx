'use client';

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Provider as ReduxProvider } from 'react-redux';
import { theme } from '@/config/theme';
import { store } from '@/store';

/**
 * SOLID Principle: Single Responsibility
 * Ten komponent ma jedną odpowiedzialność - dostarczanie kontekstu
 * dla całej aplikacji (MUI Theme + Redux Store)
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReduxProvider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ReduxProvider>
  );
}

