import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveSemester = async (sem, data) => {
  try {
    await AsyncStorage.setItem(`sem-${sem}`, JSON.stringify(data));
  } catch (e) {
    console.log("Save error:", e);
  }
};

export const loadSemester = async (sem) => {
  try {
    const data = await AsyncStorage.getItem(`sem-${sem}`);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.log("Load error:", e);
    return null;
  }
};