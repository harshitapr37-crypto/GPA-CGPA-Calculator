import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerTitle: "CGPA & GPA Calculator",
        headerTitleAlign: "center",
      }}
    />
  );
}