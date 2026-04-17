/*Ejercicio 1 */
const auto = {
    marca: "Fiat",
    modelo: "Cronnos",
    año: 2024
};
console.log(auto.modelo);

/*Ejercicio 2 */
let persona = {
    nombre: "Facundo",
    edad: 23
};
persona.edad = 26;
persona.profesion = "Programador";
console.log(persona);

/*Ejercicio 3  */
const libro = {
    titulo: "Cronicas Marcianas",
    autor: "Ray Bradbury",
    año: 1950
};
const { titulo, autor } = libro;
console.log(titulo); 
console.log(autor);

/*Ejercicio 4 */
const alumnos = [
    { nombre: "Lucas", nota: 8 },
    { nombre: "Sol", nota: 9 },
    { nombre: "Geremias", nota: 7 }
];
let mejor = alumnos[0];
for (let alumno of alumnos) {
    if (alumno.nota > mejor.nota) {
        mejor = alumno;
    }
}
console.log(mejor.nombre);