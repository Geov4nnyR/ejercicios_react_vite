//3.	Del siguiente arreglo devolver un nuevo arreglo con los valores divididos para 5.
//const arreglo = [5,10,15,20,25,30,35,40,45,50]
//Recomendación emplear función map.
//Nota: https://www.geeksforgeeks.org/typescript-array-map-method/
function Ejercicio3() {
const arreglo = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

const nuevoArreglo = arreglo.map((numero) => numero / 5); //lo que pide la actividad

return (
    <section>
    <h2>Ejercicio 3: Dividir elementos para 5</h2>

    <p>Arreglo inicial:</p>
    <p>{arreglo.join(", ")}</p>

    <p>nuevo arreglo:</p>
    <p>{nuevoArreglo.join(", ")}</p>
    </section>
);
}

export default Ejercicio3;


