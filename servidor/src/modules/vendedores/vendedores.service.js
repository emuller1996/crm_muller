import { client } from "../../db.js";
import {
  crearElasticByType,
  getDocumentById,
  updateElasticByType,
} from "../../utils/index.js";
import { INDEX_ES_MAIN } from "../../config.js";

const TYPE = "vendedor";

export const TIPOS = ["interno", "externo"];
export const ESTADOS = ["activo", "inactivo"];

const notFound = () => {
  const err = new Error("Vendedor no encontrado");
  err.status = 404;
  return err;
};

const getUserName = async (id) => {
  if (!id) return null;
  try {
    const user = await getDocumentById(id);
    return user?.name ?? null;
  } catch {
    return null;
  }
};

export const getAll = async (empresaId, { estado = "" } = {}) => {
  const filter = [
    { term: { "type.keyword": TYPE } },
    { term: { "empresa_id.keyword": empresaId } },
  ];
  if (estado) filter.push({ term: { "estado.keyword": estado } });

  const result = await client.search({
    index: INDEX_ES_MAIN,
    size: 100,
    body: {
      query: { bool: { filter } },
      sort: [{ createdTime: { order: "desc" } }],
    },
  });
  return result.body.hits.hits.map((h) => ({ ...h._source, _id: h._id }));
};

/** Vendedores activos para selectores (p. ej. en la factura). Maximo 100. */
export const getActivos = async (empresaId) => {
  const vendedores = await getAll(empresaId, { estado: "activo" });
  return vendedores
    .map((v) => ({ _id: v._id, nombre: v.nombre ?? "", tipo: v.tipo }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
};

export const pagination = async ({
  perPage = 12,
  page = 1,
  search = "",
  tipo = "",
  estado = "",
  empresa_id,
}) => {
  const size = Math.max(1, Number(perPage) || 12);
  const from = (Math.max(1, Number(page) || 1) - 1) * size;

  const consulta = {
    index: INDEX_ES_MAIN,
    size,
    from,
    body: {
      query: {
        bool: {
          must: [],
          filter: [
            { term: { "type.keyword": TYPE } },
            { term: { "empresa_id.keyword": empresa_id } },
          ],
        },
      },
      sort: [{ createdTime: { order: "desc" } }],
    },
  };

  if (search) {
    consulta.body.query.bool.must.push({
      query_string: { query: `*${search}*`, fields: ["nombre", "descripcion"] },
    });
  }
  if (tipo) consulta.body.query.bool.filter.push({ term: { "tipo.keyword": tipo } });
  if (estado) consulta.body.query.bool.filter.push({ term: { "estado.keyword": estado } });

  const result = await client.search(consulta);
  const total = result.body.hits.total.value;

  const data = await Promise.all(
    result.body.hits.hits.map(async (h) => ({
      ...h._source,
      _id: h._id,
      user_create: { name: await getUserName(h._source.user_create_id) },
    })),
  );

  return { data, total, total_pages: Math.ceil(total / size) };
};

/** Devuelve el vendedor solo si es de ese tipo y de la empresa indicada. */
export const getById = async (id, empresaId) => {
  let doc;
  try {
    doc = await getDocumentById(id);
  } catch {
    throw notFound();
  }
  if (!doc || doc.type !== TYPE || doc.empresa_id !== empresaId) throw notFound();
  return { ...doc, _id: id };
};

export const create = async (data) => {
  const response = await crearElasticByType(data, TYPE);
  return { ...data, _id: response.body._id };
};

export const update = async (id, empresaId, data) => {
  await getById(id, empresaId);
  await updateElasticByType(id, data);
  return getById(id, empresaId);
};
