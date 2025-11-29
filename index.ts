import { LibraryBook } from "./types/libraryBook";

const book1 = new LibraryBook({
    title: "1984",
    author: "George Orwell",
    year: 1949
});

const book2 = new LibraryBook({
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    year: 1937
});

book1.borrow("Байрам");
book2.borrow("Иван");