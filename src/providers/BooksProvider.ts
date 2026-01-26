import { PROVIDER_URL } from "@/config/envs";
import { Book } from "@/models/Book";
import { BookProviderParams } from "@/providers/dtos/BookProviderParams";
import {
  BookProviderResponse,
  BookProviderResponseSchema,
} from "@/providers/dtos/BookProviderResponse";
import { ProviderError } from "@/providers/errors/ProviderError";
import { IBookProvider } from "@/providers/IBookProvider";
import axios, { isAxiosError } from "axios";
import { ZodError } from "zod";

export class BookProvider implements IBookProvider {
  async getBooks(params: BookProviderParams): Promise<Book[]> {
    try {
      const response = await axios.get<BookProviderResponse[]>(PROVIDER_URL, {
        params: params,
      });

      // validar con zod la response y parsear
      const parsedData = BookProviderResponseSchema.array().parse(
        response.data,
      );

      // mappear al modelo Book
      const books: Book[] = parsedData.map((item) => ({
        id: item.id.toString(),
        name: item.name,
        author: item.author,
        unitsSold: item.units_sold,
        price: item.price,
      }));

      return books;
    } catch (error) {
      console.error("BookProvider getBooks error:", error);
      let details = "unknown error";
      if (isAxiosError(error)) {
        details = error.response?.data || error.message;
      } else if (error instanceof ZodError) {
        // error de validación de Zod
        details = error.issues.map((issue) => issue.message).join(", ");

        throw new ProviderError(
          `BookProvider response validation error: ${details}`,
        );
      }
      // fallback

      throw new ProviderError(`Failed to fetch book provider: ${details}`);
    }
  }
}
