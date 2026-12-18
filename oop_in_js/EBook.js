import { Book } from './Book.js';

export class EBook extends Book {
  #fileFormat;

  static ALLOWED_FORMATS = ['PDF', 'EPUB', 'MOBI', 'FB2', 'TXT'];

  constructor(title, author, year, fileFormat) {
    super(title, author, year);
    this.fileFormat = fileFormat;
  }

  get fileFormat() {
    return this.#fileFormat;
  }

  set fileFormat(value) {
    if (typeof value !== 'string') {
      throw new Error('Формат файлу має бути рядком');
    }
    const format = value.trim().toUpperCase();
    if (!EBook.ALLOWED_FORMATS.includes(format)) {
      throw new Error(`Непідтримуваний формат "${value}". Дозволені: ${EBook.ALLOWED_FORMATS.join(', ')}`);
    }
    this.#fileFormat = format;
  }

  printInfo() {
    console.log(`${super.getInfo()}, формат файлу: ${this.fileFormat}`);
  }

  static fromBook(book, fileFormat) {
    if (!(book instanceof Book)) {
      throw new TypeError('Перший аргумент має бути екземпляром Book');
    }
    return new EBook(book.title, book.author, book.year, fileFormat);
  }
}