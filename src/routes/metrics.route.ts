import { MetricsHandler } from "@/handlers/metrics.handler";
import { BookProvider } from "@/providers/BooksProvider";
import { MetricsService } from "@/services/metrics.service";
import { Router } from "express";

const router = Router();

// Inyeccion de dependencias
const booksProvider = new BookProvider();

const metricsService = new MetricsService(booksProvider);

const metricsHandler = new MetricsHandler(metricsService);

// Definicion de rutas

router.get("/", metricsHandler.get.bind(metricsHandler));

export default router;
