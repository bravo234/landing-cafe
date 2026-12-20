// =========================================================
// Armador de suscripción: calcula el precio en vivo
// =========================================================

// Precio por envío según cantidad (despacho incluido)
const PRECIOS = { 250: 9900, 500: 18500, 1000: 34000 };
const NOMBRE_CANTIDAD = { 250: "250 g", 500: "500 g", 1000: "1 kg" };

const form = document.getElementById("armador");
const precioEnvio = document.getElementById("precioEnvio");
const detalle = document.getElementById("detalle");
const confirmacion = document.getElementById("confirmacion");

const pesos = (n) => new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" }).format(n);

function leerOpciones() {
  const datos = new FormData(form);
  return {
    cantidad: datos.get("cantidad"),
    molienda: datos.get("molienda"),
    enviosPorMes: Number(datos.get("frecuencia")),
  };
}

function actualizar() {
  const { cantidad, molienda, enviosPorMes } = leerOpciones();
  const precio = PRECIOS[cantidad];
  const frecuenciaTexto = enviosPorMes === 2 ? "cada 2 semanas" : "una vez al mes";

  precioEnvio.textContent = pesos(precio);
  detalle.textContent = `${NOMBRE_CANTIDAD[cantidad]} en ${molienda.toLowerCase()}, ${frecuenciaTexto} · ${pesos(precio * enviosPorMes)} al mes · despacho incluido`;
  confirmacion.textContent = "";
}

// "change" se dispara cada vez que el usuario elige otra opción
form.addEventListener("change", actualizar);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const { cantidad } = leerOpciones();
  // Demo: en un sitio real aquí se enviaría a la pasarela de pago
  confirmacion.textContent = `Listo: suscripción de ${NOMBRE_CANTIDAD[cantidad]} creada. (Es una demo, no se hizo ningún cobro.)`;
});

actualizar();
