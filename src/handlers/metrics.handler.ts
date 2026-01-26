import { IMetricsService } from "@/services/IMetricsService";
import { Response, Request } from "express";
import { HttpStatusCode } from "axios";
import { ProviderError } from "@/providers/errors/ProviderError";
import { MetricsServiceError } from "@/services/errors/MetricsServiceError";
import { MetricsParamsDTO } from "@/services/dto/MetricsParamsDTO";
import {
  ErrorMetricsResponseDto,
  MetricsResponse,
} from "@/handlers/dtos/MetricsReponse";
import { MetricsQueryParamsSchema } from "@/handlers/metrics.handler.schema";
import { ZodError } from "zod";

export class MetricsHandler {
  constructor(private readonly metricsService: IMetricsService) {}

  public async get(
    req: Request<{}, any, any, MetricsParamsDTO>,
    res: Response<MetricsResponse | ErrorMetricsResponseDto>,
  ): Promise<void> {
    try {
      const validatedQueryParams = MetricsQueryParamsSchema.parse(req.query);
      const metrics =
        await this.metricsService.calculateMetrics(validatedQueryParams);

      res.status(HttpStatusCode.Ok).json(metrics);
    } catch (error) {
      console.error(error);

      if (error instanceof ProviderError) {
        res.status(HttpStatusCode.BadGateway).json({ message: error.message });
      } else if (error instanceof MetricsServiceError) {
        res
          .status(HttpStatusCode.InternalServerError)
          .json({ message: error.message });
      } else if (error instanceof ZodError) {
        res.status(HttpStatusCode.BadRequest).json({
          message: "Invalid query parameters",
          errors: error.issues,
        });
        return;
      }
      // fallback
      else {
        res
          .status(HttpStatusCode.InternalServerError)
          .json({ message: "Internal Server Error" });
      }
    }
  }
}
