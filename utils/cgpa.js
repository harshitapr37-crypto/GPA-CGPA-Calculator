import { gradeToPoint } from "./calculateGPA";

export const calculateCGPA = (allSemesters) => {
  let totalCredits = 0;
  let totalPoints = 0;

  allSemesters.forEach((sem) => {
    sem.forEach((sub) => {

      if (sub.type === "non-credit") return;
      if (!sub.grade) return;

      const point = gradeToPoint(sub.grade);

      totalCredits += sub.credits;
      totalPoints += point * sub.credits;
    });
  });

  if (totalCredits === 0) return "0.00";

  return (totalPoints / totalCredits).toFixed(2);
};