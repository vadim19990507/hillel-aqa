import { Book } from './Book.js';
import { EBook } from './EBook.js';


const littlePrince = new Book('Маленький принц', 'Антуан де Сент-Екзюпері', 1943);
const oldManAndSea = new Book('Старий і море', 'Ернест Гемінгвей', 1952);
const harryPotter = new Book('Гаррі Поттер і філософський камінь', 'Джоан Роулінг', 1997);

console.log('--- 1. Книги ---');
[littlePrince, oldManAndSea, harryPotter].forEach((book) => book.printInfo());


const donQuixote = new EBook('Дон Кіхот', 'Мігель де Сервантес', 1605, 'epub');
console.log('\n--- 2. Електронна книга ---');
donQuixote.printInfo();


console.log('\n--- 3. Геттери / сеттери ---');
console.log('Автор:', littlePrince.author);
littlePrince.title = 'Маленький принц (ілюстроване видання)';
console.log('Нова назва:', littlePrince.title);
donQuixote.fileFormat = 'pdf';
console.log('Новий формат:', donQuixote.fileFormat);

try {
  littlePrince.year = 3000;
} catch (error) {
  console.log('Помилка:', error.message);
}
try {
  donQuixote.fileFormat = 'docx';
} catch (error) {
  console.log('Помилка:', error.message);
}
console.log('Рік не змінився:', littlePrince.year);


console.log('\n--- 4. Найдавніша книга ---');
const oldest = Book.findOldest([littlePrince, oldManAndSea, harryPotter, donQuixote]);
oldest.printInfo();

console.log('\n--- 5. Book -> EBook ---');
const eHarryPotter = EBook.fromBook(harryPotter, 'fb2');
eHarryPotter.printInfo();
console.log('Це EBook?', eHarryPotter instanceof EBook);
console.log('Це Book?', eHarryPotter instanceof Book);