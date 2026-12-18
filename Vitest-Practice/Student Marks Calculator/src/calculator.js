// Calculate total marks
export function calculateTotal(marks) {
  return marks.reduce((total, mark) => total + mark, 0);
}

// Calculate percentage
export function calculatePercentage(marks) {
  const total = calculateTotal(marks);
  return total / marks.length;
}

// Calculate grade
export function calculateGrade(percentage) {
  if (percentage >= 90) return "A";
  if (percentage >= 75) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 40) return "D";
  return "F";
}

// Check pass or fail
export function isPassed(marks) {
  return marks.every(mark => mark >= 35);
}

// Validate marks
export function validateMarks(marks) {
  if (!Array.isArray(marks)) {
    throw new Error("Marks must be an array");
  }

  if (marks.length === 0) {
    throw new Error("Marks array cannot be empty");
  }

  if (marks.some(mark => typeof mark !== "number" || mark < 0 || mark > 100)) {
    throw new Error("Marks must be between 0 and 100");
  }

  return true;
}