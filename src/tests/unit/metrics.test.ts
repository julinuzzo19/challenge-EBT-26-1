import { Request, Response } from "express";
import { mockBooks } from "@/tests/fixtures/books.fixture";
import { IBookProvider } from "@/providers/IBookProvider";
import { MetricsHandler } from "@/handlers/metrics.handler";
import { MetricsService } from "@/services/metrics.service";
import { ProviderError } from "@/providers/errors/ProviderError";

describe("metricsHandler", () => {
  // Mock BooksProvider
  const mockBooksProvider: IBookProvider = {
    getBooks: jest.fn().mockReturnValue(mockBooks),
  };

  // Set up handler with mock provider
  const service = new MetricsService(mockBooksProvider);
  const handler = new MetricsHandler(service);

  // Mock request and response
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let jsonMock: any;

  beforeEach(() => {
    jsonMock = jest.fn();
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jsonMock,
    };
    mockReq = {
      query: {},
    };
  });

  describe("get", () => {
    it("should return metrics with empty author query", async () => {
      await handler.get(mockReq as any, mockRes as any);

      expect(mockBooksProvider.getBooks).toHaveBeenCalled();
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(jsonMock).toHaveBeenCalledWith({
        mean_units_sold: 200,
        cheapest_book: mockBooks[1],
        books_written_by_author: [],
      });
    });

    it("should return metrics with author query", async () => {
      mockReq.query = { author: "Author 1" };

      await handler.get(mockReq as any, mockRes as any);

      expect(mockBooksProvider.getBooks).toHaveBeenCalled();
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(jsonMock).toHaveBeenCalledWith({
        mean_units_sold: 200,
        cheapest_book: mockBooks[1],
        books_written_by_author: [mockBooks[0], mockBooks[2]],
      });
    });

    it("should return metrics when books empty", async () => {
      (mockBooksProvider.getBooks as jest.Mock).mockReturnValueOnce([]);
      await handler.get(mockReq as any, mockRes as any);

      expect(mockBooksProvider.getBooks).toHaveBeenCalled();
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(jsonMock).toHaveBeenCalledWith({
        mean_units_sold: 0,
        cheapest_book: null,
        books_written_by_author: [],
      });
    });

    it("should return Provider error when getBooks fails", async () => {
      (mockBooksProvider.getBooks as jest.Mock).mockRejectedValueOnce(
        new ProviderError("Provider error"),
      );

      await handler.get(mockReq as any, mockRes as any);

      expect(mockBooksProvider.getBooks).toHaveBeenCalled();
      expect(mockRes.status).toHaveBeenCalledWith(502);
      expect(jsonMock).toHaveBeenCalledWith({
        message: "Provider error",
      });
    });
  });
});
