<script>
        const secciones = document.querySelectorAll("section[id]");
        const links = document.querySelectorAll(".menu a");
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const id = entry.target.getAttribute("id");
                if (entry.isIntersecting) {
                    links.forEach(link => link.classList.remove("activo"));
                    const actual = document.querySelector(`.menu a[href="#${id}"]`);
                    if (actual) actual.classList.add("activo");
                }
            });
        }, {
            threshold: 0.45
        });
        secciones.forEach(sec => observer.observe(sec));
    </script>

    <!-- -------------------- SCRIPT tabla de los productos -------------------- -->
    <script>
        function openTab(tabName) {
            document.querySelectorAll(".tab-button").forEach(btn => btn.classList.remove("active"));
            document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
            event.target.classList.add("active");
            document.getElementById(tabName).classList.add("active");
        }
    </script>

    <!-- -------------------- SCRIPT Actividad 1 -------------------- -->
    <script>
        function calificarEjercicio1() {

            let correctas = {
                e1: "2",
            };

            let aciertos = 0;

            // Revisar pregunta por pregunta
            for (let p in correctas) {
                let opciones = document.getElementsByName(p);
                let seleccion = null;

                for (let i = 0; i < opciones.length; i++) {
                    if (opciones[i].checked) {
                        seleccion = opciones[i].value;
                        break;
                    }
                }

                if (seleccion === correctas[p]) {
                    aciertos++;
                }
            }

            // Mostrar resultado en el modal emergente
            document.getElementById("textoResultadoEj1").textContent =
                "Tu calificación es: " + aciertos + " / 1";

            abrirModal("modalResultadoEj1");
        }

        function reintentar() {
            // Deseleccionar todas las opciones
            let radios = document.querySelectorAll("input[type=radio]");
            radios.forEach(r => r.checked = false);

            cerrarModal("modalResultado");
        }
    </script>

    <!-- -------------------- SCRIPT Actividad 2 -------------------- -->
    <script>
        function calificarEjercicio2() {

            let correctas = {
                e1: "4",
            };

            let aciertos = 0;

            // Revisar pregunta por pregunta
            for (let p in correctas) {
                let opciones = document.getElementsByName(p);
                let seleccion = null;

                for (let i = 0; i < opciones.length; i++) {
                    if (opciones[i].checked) {
                        seleccion = opciones[i].value;
                        break;
                    }
                }

                if (seleccion === correctas[p]) {
                    aciertos++;
                }
            }

            // Mostrar resultado en el modal emergente
            document.getElementById("textoResultadoEj2").textContent =
                "Tu calificación es: " + aciertos + " / 1";

            abrirModal("modalResultadoEj2");
        }

        function reintentar() {
            // Deseleccionar todas las opciones
            let radios = document.querySelectorAll("input[type=radio]");
            radios.forEach(r => r.checked = false);

            cerrarModal("modalResultado");
        }
    </script>

    <!-- -------------------- SCRIPT cuestionario -------------------- -->
    <script>
        function abrirModal(id) {
            document.getElementById(id).style.display = "block";
        }

        function cerrarModal(id) {
            document.getElementById(id).style.display = "none";
        }

        function calificar() {

            let correctas = {
                p1: "b",
                p2: "a",
                p3: "c",
                p4: "v",
                p5: "b",
            };

            let aciertos = 0;

            // Revisar pregunta por pregunta
            for (let p in correctas) {
                let opciones = document.getElementsByName(p);
                let seleccion = null;

                for (let i = 0; i < opciones.length; i++) {
                    if (opciones[i].checked) {
                        seleccion = opciones[i].value;
                        break;
                    }
                }

                if (seleccion === correctas[p]) {
                    aciertos++;
                }
            }

            // Mostrar resultado en el modal emergente
            document.getElementById("textoResultado").textContent =
                "Tu calificación es: " + aciertos + " / 5";

            abrirModal("modalResultado");
        }

        function reintentar() {
            // Deseleccionar todas las opciones
            let radios = document.querySelectorAll("input[type=radio]");
            radios.forEach(r => r.checked = false);

            cerrarModal("modalResultado");
        }
    </script>

    <script>
        window.MathJax = {
            tex: {
                packages: { '[+]': ['html'] },
            },
            loader: {
                load: ['[tex]/html']
            }
        };
    </script>

    <script src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js">
    </script>

    <script>
        function togglePanel() {
            const panelContent = document.getElementById('panelContent');
            const toggleBtn = document.querySelector('.toggle-btn');

            panelContent.classList.toggle('expanded');
            toggleBtn.classList.toggle('rotated');
        }
    </script>