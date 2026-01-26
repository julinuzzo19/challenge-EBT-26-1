import { Book } from "@/models/Book";
import { BookProviderParams } from "@/providers/dtos/BookProviderParams";

export interface IBookProvider {
  getBooks(params: BookProviderParams): Promise<Book[]>;
}
