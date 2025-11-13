function calcularEdad(fechaNacimiento) {
    var fechaNac = new Date(fechaNacimiento);
    if (isNaN(fechaNac.getTime())) {
        throw new Error("Fecha de nacimiento inválida.");
    }
    var hoy = new Date();
    var edad = hoy.getFullYear() - fechaNac.getFullYear();
    if (hoy.getMonth() < fechaNac.getMonth() ||
        (hoy.getMonth() === fechaNac.getMonth() && hoy.getDate() < fechaNac.getDate())) {
        edad--;
    }
    return edad;
}
var boton = document.getElementById("calcularBtn");
var inputFecha = document.getElementById("fechaNacimiento");
var resultado = document.getElementById("resultado");
boton.addEventListener("click", function () {
    try {
        var fecha = inputFecha.value;
        if (!fecha) {
            resultado.textContent = "Por favor, ingresa una fecha.";
            return;
        }
        var edad = calcularEdad(fecha);
        resultado.textContent = "Tienes ".concat(edad, " a\u00F1os.");
    }
    catch (error) {
        resultado.textContent = error.message;
    }
});
