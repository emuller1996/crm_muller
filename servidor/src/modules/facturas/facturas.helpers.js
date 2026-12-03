import { getDocumentById } from "../../utils/index.js";

export const buildFactura = async (factura) => {
  try {
    if (factura.client_id && factura.client_id !== "cliente_mostrador" ) {
      factura.client =
        await getDocumentById(factura.client_id);
    }

    if (factura.user_create_id) {
      const user = await getDocumentById(
        factura.user_create_id
      );

      factura.user_create = {
        name: user?.name ?? null,
      };
    }

    delete factura.user_create_id;
  } catch (error) {
    console.log(error);
  }

  // Vendedor (aparte: si fue borrado no debe romper el resto)
  if (factura.vendedor_id) {
    try {
      const vendedor = await getDocumentById(factura.vendedor_id);
      factura.vendedor = { _id: factura.vendedor_id, nombre: vendedor?.nombre ?? null };
    } catch {
      factura.vendedor = { _id: factura.vendedor_id, nombre: null };
    }
  }

  return factura;
};

export const buildPagoFactura = async (pago) => {
  try {
    if (pago.user_create_id) {
      const user = await getDocumentById(
        pago.user_create_id
      );

      pago.user_create = {
        name: user?.name ?? null,
      };
    }

    delete pago.user_create_id;
  } catch (error) {
    console.log(error);
  }

  return pago;
};