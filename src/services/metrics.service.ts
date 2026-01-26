import {
  getBooksWrittenByAuthor,
  getCheapestBook,
  getMeanUnitsSold,
} from "@/helpers/books.helper";
import { ProviderError } from "@/providers/errors/ProviderError";
import { IBookProvider } from "@/providers/IBookProvider";
import { MetricsParamsDTO } from "@/services/dto/MetricsParamsDTO";
import { MetricsResultDTO } from "@/services/dto/MetricsResultDTO";
import { MetricsServiceError } from "@/services/errors/MetricsServiceError";

export class MetricsService {
  constructor(private readonly booksProvider: IBookProvider) {}

  public async calculateMetrics(
    params: MetricsParamsDTO,
  ): Promise<MetricsResultDTO> {
    try {
      const books = await this.booksProvider.getBooks(params);

      const meanUnitsSold = getMeanUnitsSold(books);
      const cheapestBook = getCheapestBook(books);
      const booksWrittenByAuthor = params.author
        ? getBooksWrittenByAuthor(books, params.author)
        : [];

      return {
        books_written_by_author: booksWrittenByAuthor,
        cheapest_book: cheapestBook,
        mean_units_sold: meanUnitsSold,
      };
    } catch (error) {
      if (error instanceof ProviderError) {
        throw new ProviderError(
          error.message || "Failed to fetch books from provider",
          error.details,
        );
      }
      throw new MetricsServiceError("Failed to calculate metrics");
    }
  }
}
