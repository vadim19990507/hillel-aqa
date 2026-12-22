const BASE_URL = 'https://jsonplaceholder.typicode.com';

function parseResponse(response) {
  if (!response.ok) {
    throw new Error(`Помилка HTTP: ${response.status}`);
  }
  return response.json();
}

function getTodo() {
  return fetch(`${BASE_URL}/todos/1`).then(parseResponse);
}

function getUser() {
  return fetch(`${BASE_URL}/users/1`).then(parseResponse);
}

const allResult = Promise.all([getTodo(), getUser()]);

allResult
  .then(([todo, user]) => {
    console.log('all, todo:', todo);
    console.log('all, user:', user);
  })
  .catch((error) => {
    console.error('Помилка в Promise.all:', error.message);
  });

const raceResult = Promise.race([getTodo(), getUser()]);

raceResult
  .then((winner) => {
    console.log('race, перший:', winner);
  })
  .catch((error) => {
    console.error('Помилка в Promise.race:', error.message);
  });