import * as service from "./facturas.service.js";
import { jwtDecode } from "jwt-decode";

export const getAll = async (req, res) => {
  try {
    res.json(await service.getAll(req.empresaId));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    res.json(await service.getById(req.params.id));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const pagination = async (req, res) => {
  try {
    res.json(await service.pagination({ ...req.query, empresa_id: req.empresaId }));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPerDay = async (req, res) => {
  try {
    res.json(await service.getPerDay(req.params.date, req.empresaId));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const create = async (req, res) => {
  try {
    if (!req.body.caja_id) {
      return res.status(400).json({ message: "La caja es obligatoria" });
    }
    req.body.empresa_id = req.empresaId;
    const result = await service.create(
      req.body,
      req.headers["access-token"]
    );
    res.status(201).json(result);
  } catch (error) {
    // error.status = 400 para errores de validacion (p. ej. detalle de pago mixto)
    res.status(error.status || 500).json({ message: error.message });
  }
};

export const update = async (req, res) => {
  try {
    res.json(await service.update(req.params.id, req.body));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPago = async (req, res) => {
  try {
    req.body.empresa_id = req.empresaId;
    res.status(201).json(
      await service.createPago(
        req.params.id,
        req.body,
        req.headers["access-token"]
      )
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Body: { vendedor_id: string | null }  (null = quitar vendedor)
export const asignarVendedor = async (req, res) => {
  try {
    const vendedorId = req.body?.vendedor_id ?? null;
    if (vendedorId !== null && typeof vendedorId !== "string") {
      return res.status(400).json({ message: "vendedor_id no valido." });
    }
    const userId = jwtDecode(req.headers["access-token"])?._id;
    res.json(await service.asignarVendedor(req.params.id, vendedorId, req.empresaId, userId));
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message });
  }
};

export const anularFactura = async (req, res) => {
  try {
    res.json(await service.anularFactura(req.params.id, req.headers["access-token"]));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPagos = async (req, res) => {
  try {
    res.json(await service.getPagos(req.params.id));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
