import { Router } from "express";
import * as controller from "./vendedores.controller.js";
import { checkPermission } from "../../middleware/acl.middleware.js";

const router = Router();

router.get("/", checkPermission("vendedores.read"), controller.getAll);
// Solo requiere sesion: lo usa el selector de vendedor de la factura
router.get("/activos", controller.activos);
router.get("/pagination", checkPermission("vendedores.read"), controller.pagination);
router.get("/:id", checkPermission("vendedores.read"), controller.getById);
router.post("/", checkPermission("vendedores.create"), controller.create);
router.put("/:id", checkPermission("vendedores.update"), controller.update);
router.patch("/:id/estado", checkPermission("vendedores.delete"), controller.cambiarEstado);

export default router;
