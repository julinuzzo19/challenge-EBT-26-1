import { Book } from "@/models/Book";

export const mockAuthorBook = "Author 1";

export const mockBooks: Book[] = [
  {
    id: "1",
    name: "Book 1",
    author: mockAuthorBook,
    unitsSold: 100,
    price: 20,
  },
  { id: "2", name: "Book 2", author: "Author 2", unitsSold: 200, price: 15 },
  {
    id: "3",
    name: "Book 3",
    author: mockAuthorBook,
    unitsSold: 300,
    price: 25,
  },
];
