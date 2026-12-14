window.addEventListener("DOMContentLoaded", function () {
    alert("Bienvenido al mejor sitio web de rectas de cocina🍳, Si es lo que buscabas, ¡Llegaste al lugar correcto!");
});

function cartelhm() {alert("Hola mundo!")}

function instalarEstilosModoOscuro() {
    if (!document.getElementById("estilos-modo-oscuro")) {
        const estilos = document.createElement("style");
        estilos.id = "estilos-modo-oscuro";
        estilos.textContent = `
            body,
            body * {
                transition:
                    background-color 0.5s ease,
                    color 0.5s ease,
                    border-color 0.5s ease,
                    box-shadow 0.5s ease;
            }

            body {
                position: relative;
                isolation: isolate;
            }

            body::before {
                content: "";
                position: fixed;
                inset: 0;
                z-index: -1;
                background: linear-gradient(
                    135deg,
                    rgba(17, 24, 39, 0.94),
                    rgba(11, 18, 32, 0.94)
                );
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.5s ease;
            }

            html.modo-oscuro body {
                color: #e5e7eb;
                background-color: #111827;
            }

            html.modo-oscuro body::before {
                opacity: 1;
            }

            html.modo-oscuro body nav {
                background-color: #111827;
                border-color: #374151;
            }

            html.modo-oscuro body header,
            html.modo-oscuro body aside,
            html.modo-oscuro body footer {
                background-color: #1f2937;
                border-color: #374151;
            }

            html.modo-oscuro body .subtitulo,
            html.modo-oscuro body .parrafo {
                color: #e5e7eb;
            }

            html.modo-oscuro body .bajada {
                color: #d1d5db;
                background-color: #263545;
                border-color: #5cc9bc;
            }

            html.modo-oscuro body .contacto-card,
            html.modo-oscuro body .card {
                color: #e5e7eb;
                background-color: #1f2937;
                border-color: #4b5563;
            }

            html.modo-oscuro body .contacto-etiqueta {
                color: #5cc9bc;
            }

            html.modo-oscuro body .contacto-link {
                color: #e5e7eb;
                background-color: #263545;
                border-color: #4b5563;
            }

            html.modo-oscuro body .contacto-link:hover {
                color: #fff;
                background-color: #374151;
            }

            html.modo-oscuro body .cierre-receta,
            html.modo-oscuro body .contacto-volver,
            html.modo-oscuro body .webmaster {
                color: #f9fafb;
                background-color: #111827;
                border-color: #5cc9bc;
            }

            html.modo-oscuro body .audio {
                background-color: #1f2937;
                border-color: #5cc9bc;
            }

            html.modo-oscuro body .video-receta,
            html.modo-oscuro body .mapinha,
            html.modo-oscuro body .logo,
            html.modo-oscuro body .redes {
                border-color: #4b5563;
            }

            html.modo-oscuro body button {
                color: #e5e7eb;
                background-color: #263545;
                border-color: #5cc9bc;
            }
        `;
        document.head.appendChild(estilos);
    }
}

function cambiomodo() {
    instalarEstilosModoOscuro();
    const modoOscuro = document.documentElement.classList.toggle("modo-oscuro");
    localStorage.setItem(
        "modo-oscuro",
        modoOscuro ? "oscuro" : "claro"
    );
}

instalarEstilosModoOscuro();

if (localStorage.getItem("modo-oscuro") === "oscuro") {
    document.documentElement.classList.add("modo-oscuro");
}