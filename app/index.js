import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function Home() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20
      }}
    >
      <Text style={{ fontSize: 26, marginBottom: 30 }}>
        CHOOSE THE OPERATION
      </Text>

      <Pressable
        onPress={() => router.push('/selectSemester')}
        style={{
          backgroundColor: "#2196F3",
          padding: 15,
          width: "100%",
          borderRadius: 10,
          marginBottom: 15
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontSize: 16 }}>
          Calculate GPA
        </Text>
      </Pressable>

      <Pressable
        onPress={() => router.push('/cgpa')}
        style={{
          backgroundColor: "#4CAF50",
          padding: 15,
          width: "100%",
          borderRadius: 10
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontSize: 16 }}>
          View CGPA
        </Text>
      </Pressable>
    </View>
  );
}