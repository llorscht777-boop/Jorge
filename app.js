const formulario = document.querySelector('form');
const partidas = document.querySelector('#partidas');
const moneda = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

function actualizar() {
  let subtotal = 0;
  for (const fila of partidas.children) {
    const [, cantidad, precio] = fila.querySelectorAll('input');
    subtotal += cantidad.valueAsNumber * Math.round(precio.valueAsNumber * 100);
    fila.querySelector('button').disabled = partidas.childElementCount === 1;
  }

  const tasa = document.querySelector('#iva').valueAsNumber;
  const impuesto = Math.round(subtotal * tasa / 100);
  const valido = !formulario.querySelector('input[type=number]:invalid');
  const importes = { subtotal, impuesto, total: subtotal + impuesto };
  for (const [id, centavos] of Object.entries(importes)) {
    document.getElementById(id).value = valido ? moneda.format(centavos / 100) : '—';
  }
}

function agregar(concepto = '', cantidad = 1, precio = 0) {
  const fila = document.querySelector('template').content.firstElementChild.cloneNode(true);
  const valores = [concepto, cantidad, precio];
  fila.querySelectorAll('input').forEach((campo, i) => campo.value = valores[i]);
  fila.querySelector('button').onclick = () => {
    fila.remove();
    actualizar();
  };
  partidas.append(fila);
  actualizar();
  if (!concepto) fila.querySelector('input').focus();
}

document.querySelector('#agregar').onclick = () => agregar();
formulario.oninput = actualizar;
formulario.onsubmit = evento => {
  evento.preventDefault();
  window.print();
};

agregar('Diseño de identidad', 1, 4500);
agregar('Plantillas para redes', 5, 300);
