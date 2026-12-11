function divide(numerator, denominator) {
  if (typeof numerator !== "number" || typeof denominator !== "number") {
    throw new TypeError("Обидва аргументи мають бути числами");
  }

  if (Number.isNaN(numerator) || Number.isNaN(denominator)) {
    throw new TypeError("Аргументи не можуть бути NaN");
  }

  if (denominator === 0) {
    throw new RangeError("Знаменник не може дорівнювати 0");
  }

  return numerator / denominator;
}

try {
  console.log("Результат:", divide(10, 2));
} catch (error) {
  console.error("Помилка:", error.message);
} finally {
  console.log("Робота завершена");
}

try {
  console.log("Результат:", divide(10, 0));
} catch (error) {
  console.error("Помилка:", error.message);
} finally {
  console.log("Робота завершена");
}

try {
  console.log("Результат:", divide("10", 2));
} catch (error) {
  console.error("Помилка:", error.message);
} finally {
  console.log("Робота завершена");
}

try {
  console.log("Результат:", divide(NaN, 5));
} catch (error) {
  console.error("Помилка:", error.message);
} finally {
  console.log("Робота завершена");
}