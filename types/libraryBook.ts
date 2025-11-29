import { Book } from "./book";
import { Borrowable } from "./borrowable";

export class LibraryBook implements Borrowable {
    public info: Book;

    constructor(info: Book) {
        this.info = info;
    }

    borrow(userName: string): void {
        console.log(`Книга "${this.info.title}" выдана пользователю ${userName}`);
    }
}