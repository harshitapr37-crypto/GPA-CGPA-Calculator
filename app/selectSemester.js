import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function SelectSemester() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, padding: 20 }}>

      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Select Semester
      </Text>

      {[1,2,3,4,5,6,7,8].map((sem) => (
        <TouchableOpacity
          key={sem}
          onPress={() => router.push(`/semester?sem=${sem}`)}
          style={{
            padding: 15,
            backgroundColor: "#2196F3",
            marginBottom: 10,
            borderRadius: 8
          }}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>
            Semester {sem}
          </Text>
        </TouchableOpacity>
      ))}

    </View>
  );
}