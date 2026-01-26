import { Book } from "../../models/Book";
import { $ZodIssue } from "zod/v4/core";

export interface MetricsResponse {
  mean_units_sold: number;
  cheapest_book: Book | null;
  books_written_by_author: Book[] | null;
}

export interface ErrorMetricsResponseDto {
  message: string;
  errors?: $ZodIssue[];
}
