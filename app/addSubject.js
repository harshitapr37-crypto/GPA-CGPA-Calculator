import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, TextInput, View } from 'react-native';

export default function AddSubject() {
  const [name, setName] = useState('');
  const [credits, setCredits] = useState('');
  const [grade, setGrade] = useState('');

  const router = useRouter();

  const handleAdd = () => {
    const newSubject = {
      name,
      credits: Number(credits),
      grade,
    };

    // 👉 SEND DATA BACK TO SEMESTER
    router.push({
      pathname: '/semester',
      params: newSubject,
    });
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Subject Name"
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="Credits"
        keyboardType="numeric"
        onChangeText={setCredits}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="Grade (O/A/B...)"
        onChangeText={setGrade}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <Button title="Save" onPress={handleAdd} />
    </View>
  );
}