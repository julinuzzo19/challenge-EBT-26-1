import { Book } from "@/models/Book";

export interface MetricsResultDTO {
  books_written_by_author: Book[];
  mean_units_sold: number;
  cheapest_book: Book | null;
}
