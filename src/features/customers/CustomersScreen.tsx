import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { supabase } from '../../lib/supabase';
import { Button, Field, styles } from '../../ui/kit';

type Customer = { id: string; name: string; phone: string; notes: string };

export function CustomersScreen() {
  const [list, setList] = useState<Customer[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const fetchCustomers = () => supabase.from('customers').select('id,name,phone,notes').order('name');

  function show({ data, error }: Awaited<ReturnType<typeof fetchCustomers>>) {
    if (error) setMessage('⚠️ Cannot load. Check internet.');
    else setList(data);
  }

  useEffect(() => { fetchCustomers().then(show); }, []);

  async function save() {
    if (!name.trim()) return setMessage('⚠️ Add customer name');
    setBusy(true);
    const { error } = await supabase.from('customers').insert({ name: name.trim(), phone: phone.trim(), notes: notes.trim() });
    setBusy(false);
    if (error) return setMessage('⚠️ Not saved. Try again.');
    setName(''); setPhone(''); setNotes('');
    setMessage('✅ Saved');
    show(await fetchCustomers());
  }

  return (
    <FlatList
      style={{ flex: 1 }}
      contentContainerStyle={{ padding: 16, gap: 4 }}
      keyboardShouldPersistTaps="handled"
      data={list}
      keyExtractor={(c) => c.id}
      ListHeaderComponent={
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>CUSTOMERS</Text>
          <Field placeholder="👤 Name" value={name} onChangeText={setName} />
          <Field placeholder="📞 Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <Field placeholder="📝 Notes" value={notes} onChangeText={setNotes} />
          <Button label="💾 Save" onPress={save} disabled={busy} />
          {!!message && <Text style={styles.text}>{message}</Text>}
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.text}>👤 {item.name}  {item.phone}</Text>
          {!!item.notes && <Text style={styles.text}>{item.notes}</Text>}
        </View>
      )}
    />
  );
}
