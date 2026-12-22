function hw1(text, ms) {
  setTimeout(() => {
    console.log(text);
  }, ms);
}

hw1('hello with delay', 2000);