

// REFERENCIAS AL DOM


const startButton = document.getElementById("startButton");

const resultsSection = document.getElementById("results");

const statusMessage = document.getElementById("statusMessage");



// SOLICITUD Y VALIDACIÓN DE NÚMEROS


function requestNumber(position) {

    while (true) {

        const input = prompt(`Ingresa el número ${position} de 3:`);

        // Comprobar si el usuario canceló
        if (input === null) {
            return null;
        }

        // Evitar entradas vacías
        if (input.trim() === "") {

            alert("La entrada no puede estar vacía. Inténtalo nuevamente.");

            continue;
        }

        // Convertir el texto a número
        const number = Number(input);

        // Validar que sea un número finito
        if (Number.isFinite(number)) {

            return number;

        }

        alert("Entrada no válida. Escribe un número válido.");

    }

}



// ANÁLISIS DE LOS TRES NÚMEROS


function analyzeNumbers() {

    // Solicitar primer número
    const firstNumber = requestNumber(1);

    if (firstNumber === null) {

        showStatus(
            "Operación cancelada. Puedes intentarlo nuevamente.",
            "warning"
        );

        return;
    }


    // Solicitar segundo número
    const secondNumber = requestNumber(2);

    if (secondNumber === null) {

        showStatus(
            "Operación cancelada. Puedes intentarlo nuevamente.",
            "warning"
        );

        return;
    }


    // Solicitar tercer número
    const thirdNumber = requestNumber(3);

    if (thirdNumber === null) {

        showStatus(
            "Operación cancelada. Puedes intentarlo nuevamente.",
            "warning"
        );

        return;
    }


    // Almacenar los números en un arreglo
    const numbers = [
        firstNumber,
        secondNumber,
        thirdNumber
    ];


    
    // ORDENAMIENTO
    

    // Ordenar de menor a mayor
    const ascending = [...numbers].sort((a, b) => a - b);

    // Crear orden descendente
    const descending = [...ascending].reverse();


    
    // IDENTIFICAR MAYOR, CENTRO Y MENOR
    

    const smallest = ascending[0];

    const middle = ascending[1];

    const largest = ascending[2];


    
    // MOSTRAR RESULTADOS EN EL DOM
    

    document.getElementById("largestNumber").textContent = largest;

    document.getElementById("middleNumber").textContent = middle;

    document.getElementById("smallestNumber").textContent = smallest;

    document.getElementById("descendingOrder").textContent =
        descending.join(" · ");

    document.getElementById("ascendingOrder").textContent =
        ascending.join(" · ");


    
    // COMPROBAR SI LOS NÚMEROS SON IGUALES
    

    const equalityMessage = document.getElementById("equalityMessage");


    if (
        firstNumber === secondNumber &&
        secondNumber === thirdNumber
    ) {

        equalityMessage.className = "alert alert-info mb-0";

        equalityMessage.textContent =
            "Los tres números son iguales.";

    } else {

        equalityMessage.className = "alert alert-success mb-0";

        equalityMessage.textContent =
            "Los números no son todos iguales. Análisis completado.";

    }


    // Mostrar sección de resultados
    resultsSection.classList.remove("d-none");

    showStatus(
        "Los números se analizaron correctamente.",
        "success"
    );

}



// MENSAJES DE ESTADO


function showStatus(message, type) {

    statusMessage.className = `alert alert-${type} py-2`;

    statusMessage.textContent = message;

}



// EVENTO DEL BOTÓN


startButton.addEventListener("click", analyzeNumbers);
