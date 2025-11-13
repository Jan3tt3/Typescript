
function calcularEdad(fechaNacimiento: string): number {
  const fechaNac = new Date(fechaNacimiento);

  if (isNaN(fechaNac.getTime())) {
    throw new Error("❌ Fecha de nacimiento inválida.");
  }

  const hoy = new Date();
  let edad = hoy.getFullYear() - fechaNac.getFullYear();

  if (
    hoy.getMonth() < fechaNac.getMonth() ||
    (hoy.getMonth() === fechaNac.getMonth() && hoy.getDate() < fechaNac.getDate())
  ) {
    edad--;
  }

  return edad;
}

    
const boton = document.getElementById("calcularBtn") as HTMLButtonElement;
const inputFecha = document.getElementById("fechaNacimiento") as HTMLInputElement;
const resultado = document.getElementById("resultado") as HTMLParagraphElement;

boton.addEventListener("click", () => {
  try {
    const fecha = inputFecha.value;
    if (!fecha) {
      resultado.textContent = "⚠️ Por favor, ingresa una fecha.";
      return;
    }

    const edad = calcularEdad(fecha);
    resultado.textContent = `🎉 Tienes ${edad} años.`;
  } catch (error) {
    resultado.textContent = (error as Error).message;
  }
});
