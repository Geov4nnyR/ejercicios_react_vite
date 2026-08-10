
//1.	Crear una función con parámetros que permita calcular el área de un cuadrado.
//funcion para calcular el área de un cuadrado:
//area=lado x lado 

function calcularAreaCuadrado(lado: number): number {
  return lado * lado;
}

function Ejercicio1() {
const lado = 5;
const area = calcularAreaCuadrado(lado);

return (
    <section>
    <h2>Ejercicio 1: área de un cuadrado</h2>

    <p>Lado: {lado}</p>
    <p>Área: {area}</p>
    </section>
);
}

export default Ejercicio1;