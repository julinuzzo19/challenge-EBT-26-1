import { PROVIDER_URL } from "@/config/envs";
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
  async getBooks(params: BookProviderParams): Promise<BookProviderResponse[]> {
    try {
      const response = await axios.get<BookProviderResponse[]>(PROVIDER_URL, {
        params: params,
      });

      // validar con zod la response y parsear
      const parsedData = BookProviderResponseSchema.array().parse(
        response.data,
      );

      return parsedData;
    } catch (error) {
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
