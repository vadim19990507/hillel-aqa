const person = {
  firstName: "Вадим",
  lastName: "Пашковський",
  age: 27,
};

person.email = "vadym@example.com";


delete person.age;


console.log(person);