import { BookProvider } from "@/providers/BooksProvider";
import { IBookProvider } from "@/providers/IBookProvider";
import {
  mockApiResponse1,
  mockApiResponse2,
  mockAuthorBook,
  mockBooks,
} from "@/tests/fixtures/books.fixture";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("Books Provider", () => {
  let bookProvider: IBookProvider;

  beforeEach(async () => {
    jest.resetAllMocks();
    bookProvider = new BookProvider();
  });

  it("should fetch books without params data correctly", async () => {
    // arrange

    mockedAxios.get.mockResolvedValueOnce({
      data: mockApiResponse2,
    });

    // act
    const result = await bookProvider.getBooks({});

    // assert
    expect(result).toEqual(mockBooks);
    expect(mockedAxios.get).toHaveBeenCalledTimes(1);
    expect(mockedAxios.get).toHaveBeenCalledWith(expect.any(String), {
      params: {},
    });
  });

  it("should fetch books data with author param correctly", async () => {
    // arrange

    const expectedBooks = mockBooks.filter(
      (item) => item.author === mockAuthorBook,
    );
    mockedAxios.get.mockResolvedValueOnce({
      data: mockApiResponse1,
    });

    // act
    const result = await bookProvider.getBooks({ author: mockAuthorBook });

    // assert
    expect(result).toEqual(expectedBooks);
    expect(mockedAxios.get).toHaveBeenCalledTimes(1);
    expect(mockedAxios.get).toHaveBeenCalledWith(expect.any(String), {
      params: { author: mockAuthorBook },
    });
  });

  it("should throw ProviderError", async () => {
    // arrange
    const axiosError = {
      response: {
        data: "Service unavailable",
      },
    };

    mockedAxios.get.mockRejectedValueOnce(axiosError);
    mockedAxios.isAxiosError.mockReturnValueOnce(true);

    // act
    await bookProvider.getBooks({}).catch((error) => {
      //   assert
      expect(error.message).toContain("Failed to fetch book provider");
      expect(error.message).toContain("Service unavailable");
    });
  });

  it("should handle empty books array", async () => {
    // arrange
    mockedAxios.get.mockResolvedValueOnce({ data: [] });

    // act
    const result = await bookProvider.getBooks({});

    // assert
    expect(result).toHaveLength(0);
    expect(mockedAxios.get).toHaveBeenCalledTimes(1);
    expect(mockedAxios.get).toHaveBeenCalledWith(expect.any(String), {
      params: {},
    });
  });

  it("should handle properly errors", async () => {
    // arrange
    mockedAxios.get.mockRejectedValueOnce(new Error("Test error"));
    mockedAxios.isAxiosError.mockReturnValueOnce(false);

    // act
    bookProvider.getBooks({}).catch((error) => {
      // assert
      expect(error).toBeInstanceOf(Error);
      expect(error.message).toContain("unknown error");
    });
  });
});
