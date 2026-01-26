import { MetricsParamsDTO } from "@/services/dto/MetricsParamsDTO";
import { MetricsResultDTO } from "@/services/dto/MetricsResultDTO";

export interface IMetricsService {
  calculateMetrics(params: MetricsParamsDTO): Promise<MetricsResultDTO>;
}
