function isAdult(age) {
  if (age >= 18) {
    return true;
  } else {
    return false;
  }
}

// True value
console.log(isAdult(25));
// False value
console.log(isAdult(15));