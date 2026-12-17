const users = [
  { name: "Вадим", email: "vadym@example.com", age: 25 },
  { name: "Олена", email: "olena@example.com", age: 30 },
  { name: "Андрій", email: "andrii@example.com", age: 22 },
];

for (const user of users) {
  console.log(user);
}

for (const { name, email, age } of users) {
  console.log(`Ім'я: ${name}, пошта: ${email}, вік: ${age}`);
}