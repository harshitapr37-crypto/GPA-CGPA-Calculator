export const calculateGPA = (subjects) => {
    let totalCredits = 0;
    let totalPoints = 0;
  
    subjects.forEach((sub) => {
      // ❌ Skip non-credit
      if (sub.type === "non-credit") return;
  
      // ❌ Skip if no grade selected
      if (!sub.grade) return;
  
      const point = gradeToPoint(sub.grade);
  
      totalCredits += sub.credits;
      totalPoints += point * sub.credits;
    });
  
    if (totalCredits === 0) return "0.00";
  
    return (totalPoints / totalCredits).toFixed(2);
  };
  
  const gradeToPoint = (grade) => {
    switch (grade) {
      case "O": return 10;
      case "A+": return 9;
      case "A": return 8;
      case "B+": return 7;
      case "B": return 6;
      case "C": return 5;
      case "D": return 4;
      case "E": return 3;
      case "F": return 0;
      default: return 0;
    }
  };