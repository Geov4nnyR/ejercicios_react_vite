//Empleando el hook useState crear un acumulador de 5. Se debe visualizar el valor del acumular y dos botones 
//(incrementar - disminuir)

import { useState } from "react";

function Ejercicio5() {
const [acumulador, setAcumulador] = useState<number>(5);

const incrementar = () => {
    setAcumulador((valorActual) => valorActual + 1);
};

const disminuir = () => {
    setAcumulador((valorActual) => valorActual - 1);
};

return (
    <section>
    <h2>Ejercicio 5: Acumulador</h2>

    <h3>Valor del acumulador: {acumulador}</h3>

    <button onClick={incrementar}>
        Incrementar
    </button>

    <button onClick={disminuir}>
        Disminuir
    </button>
    </section>
  );
}

export default Ejercicio5;