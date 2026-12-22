const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function parseResponse(response) {
  if (!response.ok) {
    throw new Error(`Помилка HTTP: ${response.status}`);
  }
  return response.json();
}

async function getTodo() {
  const response = await fetch(`${BASE_URL}/todos/1`);
  return parseResponse(response);
}

async function getUser() {
  const response = await fetch(`${BASE_URL}/users/1`);
  return parseResponse(response);
}

async function main() {
  try {
    const allResult = await Promise.all([getTodo(), getUser()]);
    console.log('all:', allResult);

    const raceResult = await Promise.race([getTodo(), getUser()]);
    console.log('race, перший:', raceResult);
  } catch (error) {
    console.error('Помилка:', error.message);
  }
}

main();