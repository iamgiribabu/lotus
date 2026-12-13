import { Pressable, StyleSheet, Text, TextInput, TextInputProps } from 'react-native';

export const font = { light: 'Montserrat_300Light', body: 'Montserrat_400Regular', bold: 'Montserrat_600SemiBold' };
export const colors = { bg: '#FFFFFF', ink: '#333333', line: '#D6D6D6' };

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, padding: 16, gap: 10 },
  title: { fontFamily: font.light, fontSize: 26, letterSpacing: 4, color: colors.ink, borderBottomWidth: 1, borderColor: colors.ink, paddingBottom: 8 },
  text: { fontFamily: font.body, fontSize: 16, color: colors.ink },
  input: { fontFamily: font.body, fontSize: 16, color: colors.ink, borderWidth: 1, borderColor: colors.line, borderRadius: 10, padding: 12, minHeight: 52 },
  button: { backgroundColor: colors.ink, borderRadius: 10, minHeight: 56, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: font.bold, fontSize: 17, color: colors.bg },
  row: { borderBottomWidth: 1, borderColor: colors.line, paddingVertical: 14 },
});

export function Field(props: TextInputProps) {
  return <TextInput placeholderTextColor="#777" {...props} style={styles.input} />;
}

export function Button({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={[styles.button, disabled && { opacity: 0.5 }]}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}
