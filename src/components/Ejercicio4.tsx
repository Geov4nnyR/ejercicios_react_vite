//Crear un arreglo con objetos "alumno" y sus propiedades son nombre, 
// edad y calificaciones. Luego, escribir una función que calcule el 
// promedio de las calificaciones. 
//{
//name: "Viviana",    
//edad: 19,
//calificacion: 10,
//},
interface Alumno {
name: string;
edad: number;
calificacion: number;
}

const alumnos: Alumno[] = [
{
    name: "Viviana",
    edad: 19,
    calificacion: 10,
},
{
    name: "Wendy",
    edad: 20,
    calificacion: 8,
},
{
    name: "Gerson",
    edad: 18,
    calificacion: 9,
},
];

function calcularPromedio(alumnos: Alumno[]): number {
let suma = 0;

for (const alumno of alumnos) {
    suma += alumno.calificacion;
}

return suma / alumnos.length;
}

function Ejercicio4() {
const promedio = calcularPromedio(alumnos);

return (
    <section>
    <h2>Ejercicio 4: Alumnos y promedio</h2>

    {alumnos.map((alumno) => (
        <div key={alumno.name}>
        <p>
            <strong>Nombre:</strong> {alumno.name}
        </p>

        <p>
            <strong>Edad:</strong> {alumno.edad}
        </p>

        <p>
            <strong>Calificación:</strong> {alumno.calificacion}
        </p>

        <hr />
        </div>
    ))}

    <h3>Promedio: {promedio.toFixed(2)}</h3>
    </section>
);
}

export default Ejercicio4;