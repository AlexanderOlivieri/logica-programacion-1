
[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&pause=1000&color=F7E806&width=435&lines=L%C3%B3gica+de+programaci%C3%B3n+1+%E2%80%93+Comparador+de+tres+n%C3%BAmeros)](https://github.com/AlexanderOlivieri/logica-programacion-1)

Práctica de Generation MX desarrollada con **HTML5, CSS3, Bootstrap 5.3 y JavaScript**.

El programa solicita tres números mediante `prompt()`, valida las entradas, identifica el mayor, el intermedio y el menor, y muestra los valores ordenados de ambas maneras.

![portada_proyecto](https://github.com/AlexanderOlivieri/logica-programacion-1/blob/main/assets/images/LogicaDeProgramacion1Portada.png)
## Características

- Solicita tres números mediante `prompt()`.
- Convierte las entradas a tipo `Number`.
- Valida entradas vacías y valores que no sean números.
- Permite cancelar el proceso.
- Identifica el número mayor, el número del centro y el número menor.
- Ordena los números de mayor a menor.
- Ordena los números de menor a mayor.
- Detecta cuando los tres números son iguales.
- Presenta los resultados en el DOM.
- Permite repetir el ejercicio sin recargar la página.

## Tecnologías utilizadas

 <p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=html,css,js,bootstrap,vscode,git,github" />
  </a>
</p>

- HTML5
- CSS3
- JavaScript (JavaScript nativo)
- Bootstrap 5.3
- VSCODE
- Git
- GitHub

## Estructura del proyecto

```text
logica-programacion-1/
│
├── index.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── script.js
│
├── README.md
│
└── .gitignore
```

## Cómo ejecutar el proyecto

1. Clona este repositorio o descarga sus archivos.
2. Abre la carpeta del proyecto en Visual Studio Code.
3. Abre `index.html` en tu navegador.
4. Presiona el botón **Ingresar tres números**.
5. Ingresa los tres valores en las ventanas `prompt`.
6. Consulta los resultados en la página.

No requiere instalación de dependencias. Bootstrap se carga mediante CDN, por lo que se necesita conexión a internet para aplicar sus estilos.

## Algoritmo

1. Iniciar el programa.
2. Solicitar el primer número.
3. Validar que no esté vacío y que sea un número válido.
4. Repetir la solicitud y validación para el segundo y tercer número.
5. Guardar los tres valores en un arreglo.
6. Crear una copia del arreglo y ordenarla de menor a mayor.
7. Obtener:
   - Menor: posición `0`.
   - Centro: posición `1`.
   - Mayor: posición `2`.
8. Crear el orden descendente invirtiendo una copia del arreglo ordenado.
9. Mostrar los resultados en el DOM.
10. Comparar los tres valores para determinar si todos son iguales.
11. Finalizar el análisis.

## Pseudocódigo

```text
INICIO

    Solicitar numero1
    Validar numero1

    Solicitar numero2
    Validar numero2

    Solicitar numero3
    Validar numero3

    numeros = [numero1, numero2, numero3]

    ascendente = ordenar numeros de menor a mayor

    descendente = invertir ascendente

    menor = ascendente[0]
    centro = ascendente[1]
    mayor = ascendente[2]

    Mostrar mayor, centro y menor

    Mostrar descendente

    Mostrar ascendente

    SI numero1 = numero2 Y numero2 = numero3 ENTONCES

        Mostrar "Los tres números son iguales"

    FIN SI

FIN
```

## Métodos y conceptos de JavaScript aplicados

| Método o concepto | Descripción |
|---|---|
| `prompt()` | Solicita los valores al usuario. |
| `Number()` | Convierte el texto ingresado a número. |
| `trim()` | Permite comprobar si la entrada está vacía. |
| `Number.isFinite()` | Valida que el valor sea un número finito. |
| `while` | Repite la solicitud hasta recibir un dato válido o cancelar. |
| `if / else` | Controla las validaciones y la detección de igualdad. |
| Arreglos `[]` | Almacenan los tres números. |
| `sort()` | Ordena los números mediante un comparador numérico. |
| `reverse()` | Invierte el orden del arreglo. |
| Spread operator `...` | Crea copias de los arreglos. |
| `join()` | Convierte los elementos del arreglo en texto. |
| `getElementById()` | Selecciona elementos HTML. |
| `textContent` | Inserta los resultados en el DOM. |
| `addEventListener()` | Ejecuta el análisis al presionar el botón. |
| `classList.remove()` | Hace visible la sección de resultados. |

### ¿Por qué utilizamos `(a, b) => a - b` en sort()?

Por defecto, `sort()` ordena los elementos como cadenas de texto.

El comparador `(a, b) => a - b` permite realizar un ordenamiento numérico correcto, incluso cuando los valores tienen más de un dígito o son negativos.

## Pruebas realizadas

| Entradas | Mayor a menor | Menor a mayor |
|---|---|---|
| `4, 4, 2` | `4, 4, 2` | `2, 4, 4` |
| `4, 2, 4` | `4, 4, 2` | `2, 4, 4` |
| `2, 4, 4` | `4, 4, 2` | `2, 4, 4` |
| `1, 2, 3` | `3, 2, 1` | `1, 2, 3` |
| `9, 5, 1` | `9, 5, 1` | `1, 5, 9` |
| `7, 7, 7` | `7, 7, 7` | `7, 7, 7` |
| `-3, 0, 8` | `8, 0, -3` | `-3, 0, 8` |


**Autor:** Alexander Olivieri

**Proyecto:** Lógica de programación 1

**Formación:** Generation MX – Java Full Stack
