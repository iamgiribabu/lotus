import { useState } from 'react';
import { Text, View } from 'react-native';
import { supabase } from '../../lib/supabase';
import { Button, Field, styles } from '../../ui/kit';

export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function login() {
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setError(error ? '⚠️ Check email and password' : '');
    setBusy(false);
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>LOTUS</Text>
      <Field placeholder="📧 Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Field placeholder="🔒 Password" value={password} onChangeText={setPassword} secureTextEntry />
      {!!error && <Text style={styles.text}>{error}</Text>}
      <Button label="🔓 Open" onPress={login} disabled={busy} />
    </View>
  );
}
