import { Router } from "express";
import * as controller from "./metrics.controller.js";
import { checkPermission } from "../../middleware/acl.middleware.js";

const router = Router();

router.get("/kpis",checkPermission("metricas.read"), controller.getKPIs);
router.get("/ventas-por-dia",checkPermission("metricas.read"), controller.getVentasPorDia);
router.get("/top-productos",checkPermission("metricas.read"), controller.getTopProductos);
router.get("/ventas-por-metodo-pago",checkPermission("metricas.read"), controller.getVentasPorMetodoPago);
router.get("/top-clientes", checkPermission("metricas.read"),controller.getTopClientes);
router.get("/stock-bajo",checkPermission("metricas.read"), controller.getStockBajo);
router.get("/caja-hoy",checkPermission("metricas.read"), controller.getCajaHoy);

// Metricas detalladas por tab
router.get("/ventas",checkPermission("metricas.read"), controller.getMetricasVentas);
router.get("/compras", checkPermission("metricas.read"),controller.getMetricasCompras);
router.get("/productos",checkPermission("metricas.read"), controller.getMetricasProductos);
router.get("/clientes",checkPermission("metricas.read"), controller.getMetricasClientes);
router.get("/proveedores",checkPermission("metricas.read"), controller.getMetricasProveedores);

export default router;
