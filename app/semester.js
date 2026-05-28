import { useEffect, useState } from 'react';
import {
    Button,
    ScrollView,
    Text,
    TextInput,
    View,
} from 'react-native';

import { semesters } from '@/utils/subjectsData';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { calculateGPA } from '../utils/calculateGPA';
import { loadSemester, saveSemester } from '../utils/storage';

export default function Semester() {
  const router = useRouter();
  const { sem = "1" } = useLocalSearchParams();
  const semNumber = Number(sem);

  const [subjects, setSubjects] = useState(
    semesters[semNumber].map((s) => ({
      ...s,
      grade: null,
    }))
  );

  // ✅ LOAD SAVED DATA
  useEffect(() => {
    const load = async () => {
      const saved = await loadSemester(semNumber);
      if (saved) setSubjects(saved);
    };
    load();
  }, []);

  // ✅ SAVE DATA
  useEffect(() => {
    saveSemester(semNumber, subjects);
  }, [subjects]);

  // ✅ UPDATE GRADE
  const updateGrade = (i, g) => {
    const updated = [...subjects];
    updated[i].grade = g;
    setSubjects(updated);
  };

  // ✅ UPDATE NAME
  const updateElectiveName = (i, text) => {
    const updated = [...subjects];
    updated[i].name = text;
    setSubjects(updated);
  };

  const gpa = calculateGPA(subjects);

  return (
    <View style={{ flex: 1 }}>

      {/* HEADER */}
      <Text style={{
        fontSize: 22,
        marginTop: 10,
        marginLeft: 20,
        marginBottom: 10
      }}>
        Semester {semNumber}
      </Text>

      {/* SCROLL AREA */}
      <ScrollView contentContainerStyle={{ padding: 20 }}>

        {subjects.map((s, i) => {

          // 🔸 NON-CREDIT
          if (s.type === "non-credit") {
            return (
              <View key={i} style={{
                marginBottom: 16,
                backgroundColor: "#f0f0f0",
                padding: 12,
                borderRadius: 8
              }}>
                <TextInput
                  placeholder={s.label || "Enter subject name"}
                  value={s.name || ""}
                  onChangeText={(text) => updateElectiveName(i, text)}
                  style={{
                    borderWidth: 1,
                    padding: 8,
                    marginBottom: 8
                  }}
                />

                <Text style={{ color: "gray" }}>
                  Not counted in GPA
                </Text>
              </View>
            );
          }

          // 🔸 NORMAL SUBJECT
          return (
            <View
              key={i}
              style={{
                marginBottom: 16,
                backgroundColor: "#fff",
                borderRadius: 10,
                padding: 15,
                elevation: 3
              }}
            >

              {/* SUBJECT NAME */}
              {s.type === "elective" ? (
                <TextInput
                  placeholder={s.label || "Enter subject name"}
                  value={s.name || ""}
                  onChangeText={(text) => updateElectiveName(i, text)}
                  style={{
                    borderWidth: 1,
                    padding: 8,
                    marginBottom: 10
                  }}
                />
              ) : (
                <Text style={{ fontSize: 16, fontWeight: "600" }}>
                  {s.name} ({s.credits})
                </Text>
              )}

              {/* GRADES */}
              <View style={{
                flexDirection: "row",
                flexWrap: "wrap",
                marginTop: 10
              }}>
                {["O", "A+", "A", "B+", "B", "C", "D", "E", "F"].map((g) => {
                  const selected = s.grade === g;

                  return (
                    <Text
                      key={g}
                      onPress={() => updateGrade(i, g)}
                      style={{
                        paddingVertical: 8,
                        paddingHorizontal: 10,
                        marginRight: 6,
                        marginBottom: 6,
                        borderRadius: 6,
                        backgroundColor: selected ? "#4CAF50" : "#2196F3",
                        color: "#fff"
                      }}
                    >
                      {g}
                    </Text>
                  );
                })}
              </View>

              <Text style={{ marginTop: 8 }}>
                Selected: {s.grade || "-"}
              </Text>

            </View>
          );
        })}

        {/* spacing so last card not hidden */}
        <View style={{ height: 80 }} />

      </ScrollView>

      {/* ✅ STICKY SGPA BAR */}
      <View style={{
        padding: 15,
        backgroundColor: "#4CAF50"
      }}>
        <Text style={{
          color: "#fff",
          fontSize: 18,
          textAlign: "center"
        }}>
          GPA: {gpa}
        </Text>
      </View>

      {/* ✅ BUTTON */}
      <View style={{ padding: 10 }}>
        <Button
          title="View CGPA"
          onPress={() => router.push('/cgpa')}
        />
      </View>

    </View>
  );
}