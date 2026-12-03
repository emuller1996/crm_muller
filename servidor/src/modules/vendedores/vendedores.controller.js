import * as service from "./vendedores.service.js";
import { TIPOS, ESTADOS } from "./vendedores.service.js";
import { jwtDecode } from "jwt-decode";

const badRequest = (message) => {
  const err = new Error(message);
  err.status = 400;
  return err;
};

/**
 * Toma solo los campos permitidos y los valida.
 * parcial = true (update): solo valida los campos que vienen.
 */
const sanitize = (body = {}, parcial = false) => {
  const data = {};

  if (!parcial || body.nombre !== undefined) {
    const nombre = String(body.nombre ?? "").trim();
    if (!nombre) throw badRequest("El nombre es obligatorio.");
    data.nombre = nombre;
  }
  if (!parcial || body.tipo !== undefined) {
    if (!TIPOS.includes(body.tipo)) throw badRequest("El tipo debe ser interno o externo.");
    data.tipo = body.tipo;
  }
  if (!parcial || body.descripcion !== undefined) {
    data.descripcion = String(body.descripcion ?? "").trim();
  }
  if (body.estado !== undefined) {
    if (!ESTADOS.includes(body.estado)) throw badRequest("El estado debe ser activo o inactivo.");
    data.estado = body.estado;
  }
  return data;
};

const userId = (req) => jwtDecode(req.headers["access-token"])?._id;

const fail = (res, error) =>
  res.status(error.status || 500).json({ message: error.message });

export const getAll = async (req, res) => {
  try {
    return res.json(await service.getAll(req.empresaId, req.query));
  } catch (error) {
    return fail(res, error);
  }
};

export const activos = async (req, res) => {
  try {
    return res.json(await service.getActivos(req.empresaId));
  } catch (error) {
    return fail(res, error);
  }
};

export const pagination = async (req, res) => {
  try {
    return res.json(await service.pagination({ ...req.query, empresa_id: req.empresaId }));
  } catch (error) {
    return fail(res, error);
  }
};

export const getById = async (req, res) => {
  try {
    return res.json(await service.getById(req.params.id, req.empresaId));
  } catch (error) {
    return fail(res, error);
  }
};

export const create = async (req, res) => {
  try {
    const data = {
      ...sanitize(req.body),
      estado: "activo",
      empresa_id: req.empresaId,
      user_create_id: userId(req),
    };
    const vendedor = await service.create(data);
    return res.status(201).json({ message: "Vendedor creado.", vendedor });
  } catch (error) {
    return fail(res, error);
  }
};

export const update = async (req, res) => {
  try {
    const data = { ...sanitize(req.body, true), user_update_id: userId(req) };
    const vendedor = await service.update(req.params.id, req.empresaId, data);
    return res.json({ message: "Vendedor actualizado.", vendedor });
  } catch (error) {
    return fail(res, error);
  }
};

/** Habilita / inhabilita. Body: { estado: "activo" | "inactivo" } */
export const cambiarEstado = async (req, res) => {
  try {
    const { estado } = req.body ?? {};
    if (!ESTADOS.includes(estado)) throw badRequest("El estado debe ser activo o inactivo.");
    const vendedor = await service.update(req.params.id, req.empresaId, {
      estado,
      user_update_id: userId(req),
    });
    return res.json({
      message: estado === "activo" ? "Vendedor habilitado." : "Vendedor inhabilitado.",
      vendedor,
    });
  } catch (error) {
    return fail(res, error);
  }
};
