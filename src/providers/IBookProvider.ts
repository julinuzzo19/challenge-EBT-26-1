import { BookProviderParams } from "@/providers/dtos/BookProviderParams";
import { BookProviderResponse } from "@/providers/dtos/BookProviderResponse";

export interface IBookProvider {
  getBooks(params: BookProviderParams): Promise<BookProviderResponse[]>;
}
