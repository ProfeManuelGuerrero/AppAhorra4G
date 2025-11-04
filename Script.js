document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formulario");
    const resultado = document.getElementById("resultado");

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        //VALORES
        let monto = document.getElementById("Monto").value.trim();
        let interes = document.getElementById("interes").value.trim();
        let plazo = document.getElementById("plazo").value;
        let tiempo = document.getElementById("tiempo").value.trim();

        //VERIFICAR CAMPOS VACÍOS
        if (!monto || !interes || !tiempo || plazo === "seleccione") {
            resultado.style.display = "block";
            resultado.classList.add("error");
            resultado.innerHTML = "⚠️ Todos los campos deben estar completos.";
            return;
        } else {
            resultado.classList.remove("error");
        }

        //ELIMINAR PUNTOS Y FORMATEAR
        monto = monto.replace(/\D/g, "");
        interes = interes.replace(/,/g, ".");

        monto = parseFloat(monto);
        interes = parseFloat(interes);
        tiempo = parseFloat(tiempo);

        if (isNaN(monto) || isNaN(interes) || isNaN(tiempo) || monto <= 0 || interes <= 0 || tiempo <= 0) {
            resultado.style.display = "block";
            resultado.classList.add("error");
            resultado.innerHTML = "⚠️ Por favor, ingrese valores numéricos válidos y mayores a cero.";
            return;
        }

        //CÁLCULO DE INTERÉS COMPUESTO
        // Fórmula: Monto Final = Monto * (1 + tasa)^tiempo
        let montoFinal;
        let tasaPorPeriodo;
        
        switch (plazo) {
            case "diario":
                // Tasa diaria = tasa anual / 365
                tasaPorPeriodo = interes / 100;
                montoFinal = monto * Math.pow(1 + tasaPorPeriodo, tiempo);
                break;
            case "mensual":
                // Tasa mensual = tasa anual / 12
                tasaPorPeriodo = interes / 100;
                montoFinal = monto * Math.pow(1 + tasaPorPeriodo, tiempo);
                break;
            case "anual":
                // Tasa anual
                tasaPorPeriodo = interes / 100;
                montoFinal = monto * Math.pow(1 + tasaPorPeriodo, tiempo);
                break;
            default:
                montoFinal = monto;
        }

        const ganancia = montoFinal - monto;

        //FORMATO MONEDA
        const formatoMoneda = (num) => {
            return "$" + Math.round(num).toLocaleString("es-CL");
        };

        resultado.style.display = "block";
        resultado.innerHTML = `
            <p>💰 Ganancia Total: <strong>${formatoMoneda(ganancia)}</strong></p>
            <p>🏦 Monto Final: <strong>${formatoMoneda(montoFinal)}</strong></p>
            <button id="limpiar">Realizar otra simulación</button>
        `;

        //LIMPIAR CAMPOS
        document.getElementById("limpiar").addEventListener("click", () => {
            formulario.reset();
            resultado.style.display = "none";
        });
    });

    // 🤖 Robot - Tips
    const robotBtn = document.getElementById("robot-btn");
    const robotTips = document.getElementById("robot-tips");
    const cerrarTips = document.getElementById("cerrar-tips");

    robotBtn.addEventListener("click", () => {
        robotTips.style.display = "block";
    });

    cerrarTips.addEventListener("click", () => {
        robotTips.style.display = "none";
    });

    // Navegación por pestañas
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remover clase active de todos
            tabBtns.forEach(b => b.classList.remove("active"));
            tabContents.forEach(content => content.classList.remove("active"));

            // Agregar clase active al seleccionado
            btn.classList.add("active");
            const tabId = btn.getAttribute("data-tab");
            document.getElementById(tabId).classList.add("active");
        });
    });
});
