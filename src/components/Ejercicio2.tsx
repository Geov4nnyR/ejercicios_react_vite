//2.	Desarrolle una función que reciba un arreglo como parámetro y como resultado
//  retorne la suma de los elementos del arreglo.

// Función para sumar los elementos de un arreglo
function sumarArreglo(numeros: number[]): number {
let suma = 0;

for (const numero of numeros) {
    suma += numero;
}

return suma;
}

function Ejercicio2() {
const arreglo = [10, 20, 30, 40, 50];

const resultado = sumarArreglo(arreglo);

return (
    <section>
    <h2>Ejercicio 2: Suma arreglo</h2>

    <p>Arreglo: {arreglo.join(", ")}</p>
    <p>Suma: {resultado}</p>
    </section>
);
}

export default Ejercicio2;