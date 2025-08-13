class Book {
    id: number;
    title: string;
    author: string;
    year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}

class Library<T> {
    private books: T[] = [];

    addBook(book: T): void {
        this.books.push(book);
    }

    getBookById(id: number):T | undefined {
        return this.books.find((book: T) => (book as Book).id === id);
    }

    removeBook(id: number) {
        this.books.filter((book: T) => (book as Book).id !== id)
    }

    updateBook(id: number | string, newBook: T) {
        const index = this.books.findIndex((book: T) => (book as Book).id === id);
        if (index !== -1) {
            this.books[index] = newBook;
        }
    }

    listBooks(): T[] {
        return this.books;
    }

    findBooksByTitleOrAuthor(searchTerm: string): T[] {
        return this.books.filter((book: T) =>
        (book as Book).title?.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()) ||
        (book as Book).author?.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase())
        )
    }

    getTotalBooks(): number {
        return this.books.length;
    }

    findBooksByYear(year: number): T[] {
        return this.books.filter((book: T) => (book as Book).year === year);
    }
}

const library = new Library<Book>();

const book1 = new Book(1, "Sách 1", "Nguyen Van A", 2020);
const book2 = new Book(2, "Sách 2", "Nguyen Van B", 2022);
const book3 = new Book(3, "Sách 3", "Nguyen Van C", 2025);

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

console.log("Danh sach cac quan sach co trong thu vien: ", library.listBooks());

console.log("Cuon sach co id = 1: ", library.getBookById(1));

const updateBookDto: Omit<Book, "id"> = {
    title: "Sach 4",
    author: "Le Van C",
    year: 2000
}

// library.updateBook(2, updateBookDto)

