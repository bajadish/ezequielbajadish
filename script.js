document.addEventListener("DOMContentLoaded", () => {
  const obras = [
    { titulo: "Ciudad de Vidrio", descripcion: "Una distopía sobre control, vigilancia y Münzen." },
    { titulo: "TRES", descripcion: "Historia de violencia, identidad y misticismo." },
    { titulo: "El Conjurista", descripcion: "Chacho Perro Ramírez entre sombras y cárceles." }
  ];

  const lista = document.getElementById("lista-obras");

  obras.forEach(o => {
    const div = document.createElement("div");
    div.className = "obra";
    div.innerHTML = `<h3>${o.titulo}</h3><p>${o.descripcion}</p>`;
    lista.appendChild(div);
  });

  const form = document.getElementById("form-contacto");
  form.addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("respuesta").innerText = "Gracias por tu mensaje. Te contactaré pronto.";
    form.reset();
  });
});
