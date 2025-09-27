const mesesInput = document.getElementById("meses");
const sueldoInput = document.getElementById("sueldo");
const nombreInput = document.getElementById("name");
const pago = document.getElementById("suma");
const nombreSalida = document.getElementById("nombreEmpleado");

function calcular() {
    const meses = parseInt(mesesInput.value);
    const sueldo = parseFloat(sueldoInput.value);
    const nombre = nombreInput.value;

    // Calcular años y sobrantes
    const años = Math.floor(meses / 12);
    let sobrantes = meses % 12;

    // Aguinaldo
    let aguinaldo = años * 2000;
    if (años > 5) sobrantes += (años-5)*12;
    if (aguinaldo > 10000) aguinaldo = 10000;
    aguinaldo += sobrantes * 100;

    // Total
    const total = sueldo + aguinaldo;

    // Mostrar resultados
    nombreSalida.innerHTML = `Empleado: ${nombre} `;
    pago.innerHTML = `
        Sueldo base: $${sueldo.toFixed(2)} <br>
        Aguinaldo: $${aguinaldo.toFixed(2)} <br>
        Total a pagar: $${total.toFixed(2)}
    `;
}

// Se ejecuta cuando cambien los valores
sueldoInput.addEventListener("change", calcular);
mesesInput.addEventListener("change", calcular);
nombreInput.addEventListener("change", calcular);
