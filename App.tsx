import { Montserrat_300Light, Montserrat_400Regular, Montserrat_600SemiBold, useFonts } from '@expo-google-fonts/montserrat';
import type { Session } from '@supabase/supabase-js';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { LoginScreen } from './src/features/auth/LoginScreen';
import { CustomersScreen } from './src/features/customers/CustomersScreen';
import { supabase } from './src/lib/supabase';
import { colors } from './src/ui/kit';

export default function App() {
  const [fontsReady] = useFonts({ Montserrat_300Light, Montserrat_400Regular, Montserrat_600SemiBold });
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!fontsReady) return null;
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
        <StatusBar style="dark" />
        {session ? <CustomersScreen /> : <LoginScreen />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
