import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { loadSemester } from '../utils/storage';

export default function CGPA() {
  const [cgpa, setCgpa] = useState("0.00");

  useEffect(() => {
    const loadAll = async () => {
      let totalCredits = 0;
      let totalPoints = 0;

      for (let sem = 1; sem <= 8; sem++) {
        const data = await loadSemester(sem);

        if (!data) continue;

        data.forEach((s) => {
          if (s.type === "non-credit") return;
          if (!s.grade) return;

          const pointsMap = {
            O: 10,
            "A+": 9,
            A: 8,
            "B+": 7,
            B: 6,
            C: 5,
            D: 4,
            E: 0,
            F: 0,
          };

          const points = pointsMap[s.grade] ?? 0;

          totalCredits += s.credits;
          totalPoints += points * s.credits;
        });
      }

      if (totalCredits === 0) {
        setCgpa("0.00");
      } else {
        setCgpa((totalPoints / totalCredits).toFixed(2));
      }
    };

    loadAll();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "flex-start",
        paddingTop: 120,
        padding: 20,
        alignItems: "center"
      }}
    >
      <Text style={{ fontSize: 22, marginBottom: 10 }}>
        CGPA
      </Text>

      <Text style={{
        fontSize: 48,
        color: "#4CAF50",
        fontWeight: "bold"
      }}>
        {cgpa}
      </Text>
    </View>
  );
}