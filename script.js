document.addEventListener('DOMContentLoaded', () => {
    const nombreInput = document.getElementById('nombre');
    const rutInput = document.getElementById('rut');
    const nombreClubInput = document.getElementById('nombreClub');

    const imagenInputs = [
        document.getElementById('imagen1'), // 1. Foto del Miembro
        document.getElementById('imagen2'), // 2. Logo ASOFUR
        document.getElementById('imagen3')  // 3. Logotipo Club
    ];
    const previewImages = [
        document.getElementById('preview1'),
        document.getElementById('preview2'),
        document.getElementById('preview3')
    ];

    const mostrarDatosBtn = document.getElementById('mostrarDatos');
    const descargarCredencialBtn = document.getElementById('descargarCredencial'); 

    const displayNombre = document.getElementById('displayNombre');
    const displayRut = document.getElementById('displayRut');
    const displayNombreClub = document.getElementById('displayNombreClub');
    const displayImages = [
        document.getElementById('displayImagen1'),
        document.getElementById('displayImagen2'),
        document.getElementById('displayImagen3')
    ];
    const resultadoDiv = document.getElementById('resultado');

    const credencialDiv = document.getElementById('credencial');
    const credencialFotoMiembro = document.getElementById('credencialFotoMiembro');
    const credencialLogoAsofura = document.getElementById('credencialLogoAsofura');
    const credencialLogoClub = document.getElementById('credencialLogoClub');

    const credencialNombre = document.getElementById('credencialNombre');
    const credencialRut = document.getElementById('credencialRut');
    const credencialNombreClub = document.getElementById('credencialNombreClub');
    const credencialFecha = document.getElementById('credencialFecha');


    const setupImagePreview = (inputElement, previewElement) => {
        inputElement.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewElement.src = e.target.result;
                    previewElement.style.display = 'block';
                };
                reader.readAsDataURL(file);
            } else {
                previewElement.src = '';
                previewElement.style.display = 'none';
            }
        });
    };

    setupImagePreview(imagenInputs[0], previewImages[0]);
    setupImagePreview(imagenInputs[1], previewImages[1]);
    setupImagePreview(imagenInputs[2], previewImages[2]);

    const validarYFormatearRut = (rut) => {
        rut = rut.replace(/\./g, '').replace(/-/g, '');
        if (rut.length < 2) return null;
        const cuerpo = rut.slice(0, -1);
        const dv = rut.slice(-1).toUpperCase();
        if (!/^\d+$/.test(cuerpo)) return null;

        let suma = 0;
        let multiplo = 2;
        for (let i = cuerpo.length - 1; i >= 0; i--) {
            suma += parseInt(cuerpo[i]) * multiplo;
            multiplo = (multiplo < 7) ? multiplo + 1 : 2;
        }
        const dvEsperado = 11 - (suma % 11);

        let dvCalculado;
        if (dvEsperado === 11) {
            dvCalculado = '0';
        } else if (dvEsperado === 10) {
            dvCalculado = 'K';
        } else {
            dvCalculado = String(dvEsperado);
        }

        if (dv === dvCalculado) {
            let rutFormateado = cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            return `${rutFormateado}-${dv}`;
        } else {
            return null;
        }
    };

    mostrarDatosBtn.addEventListener('click', () => {
        const nombre = nombreInput.value.trim();
        const rut = rutInput.value.trim();
        const nombreClub = nombreClubInput.value.trim();
        const rutFormateado = validarYFormatearRut(rut);

        if (nombre === '') {
            alert('Por favor, ingrese su nombre.');
            nombreInput.focus();
            return;
        }

        if (!rutFormateado) {
            alert('Por favor, ingrese un RUT válido (ej: 12.345.678-K).');
            rutInput.focus();
            return;
        }

        if (nombreClub === '') {
            alert('Por favor, ingrese el nombre del Club Deportivo.');
            nombreClubInput.focus();
            return;
        }

        if (!imagenInputs[0].files[0]) {
            alert('Por favor, suba la Foto del Miembro (Imagen 1).');
            return;
        }
        if (!imagenInputs[1].files[0]) {
            alert('Por favor, suba el Logo ASOFUR (Imagen 2).');
            return;
        }
        if (!imagenInputs[2].files[0]) {
            alert('Por favor, suba el Logotipo del Club Deportivo (Imagen 3).');
            return;
        }


        displayNombre.textContent = nombre;
        displayRut.textContent = rutFormateado;
        displayNombreClub.textContent = nombreClub;

        imagenInputs.forEach((input, index) => {
            const file = input.files[0];
            const reader = new FileReader();
            reader.onload = function(e) {
                displayImages[index].src = e.target.result;
                displayImages[index].style.display = 'block';
            };
            reader.readAsDataURL(file);
        });
        
        resultadoDiv.style.display = 'block';

        credencialNombre.textContent = nombre;
        credencialRut.textContent = rutFormateado;
        credencialNombreClub.textContent = nombreClub;

        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        credencialFecha.textContent = today.toLocaleDateString('es-CL', options);

        const fileMiembro = imagenInputs[0].files[0];
        if (fileMiembro) {
            const reader = new FileReader();
            reader.onload = function(e) { credencialFotoMiembro.src = e.target.result; credencialFotoMiembro.style.display = 'block'; };
            reader.readAsDataURL(fileMiembro);
        }

        const fileAsofura = imagenInputs[1].files[0];
        if (fileAsofura) {
            const reader = new FileReader();
            reader.onload = function(e) { credencialLogoAsofura.src = e.target.result; credencialLogoAsofura.style.display = 'block'; };
            reader.readAsDataURL(fileAsofura);
        }

        const fileClub = imagenInputs[2].files[0];
        if (fileClub) {
            const reader = new FileReader();
            reader.onload = function(e) { credencialLogoClub.src = e.target.result; credencialLogoClub.style.display = 'block'; };
            reader.readAsDataURL(fileClub);
        }

        credencialDiv.style.display = 'flex';
        descargarCredencialBtn.style.display = 'block'; 
    });

    descargarCredencialBtn.addEventListener('click', () => {
        descargarCredencialBtn.style.display = 'none';
        resultadoDiv.style.display = 'none';

        setTimeout(() => {
            html2canvas(credencialDiv, {
                scale: 3, 
                useCORS: true, 
                logging: false 
            }).then(canvas => {
                const imgData = canvas.toDataURL('image/png');
                
                // Dimensiones de la credencial en cm
                const credencialWidthCm = 5;
                const credencialHeightCm = 11;
                
                // Convertir cm a puntos
                const credencialWidthPt = credencialWidthCm * 28.3465;
                const credencialHeightPt = credencialHeightCm * 28.3465;

                // Definir el tamaño de la página del PDF (ej. A4)
                // jspdf.jsPDF.A4 = [595.28, 841.89] puntos (ancho, alto)
                const pdfWidthPt = 595.28;  // Ancho de A4 en puntos
                const pdfHeightPt = 841.89; // Alto de A4 en puntos

                // Calcular posición para centrar la credencial en la página A4
                const xPos = (pdfWidthPt - credencialWidthPt) / 2;
                const yPos = (pdfHeightPt - credencialHeightPt) / 2;

                // Crear el PDF con formato A4
                const pdf = new window.jspdf.jsPDF({
                    orientation: 'portrait',
                    unit: 'pt',
                    format: 'a4' // ¡CAMBIO CLAVE AQUÍ! Usar formato A4
                });

                // Añadir la imagen de la credencial al PDF en la posición calculada
                pdf.addImage(imgData, 'PNG', xPos, yPos, credencialWidthPt, credencialHeightPt);
                
                const nombreArchivo = 'credencial_' + nombreInput.value.replace(/\s/g, '_') + '.pdf';
                pdf.save(nombreArchivo);

                descargarCredencialBtn.style.display = 'block';
                resultadoDiv.style.display = 'block';
            }).catch(error => {
                console.error("Error al generar la credencial:", error);
                alert("Hubo un error al descargar la credencial. Por favor, intente de nuevo.");
                descargarCredencialBtn.style.display = 'block';
                resultadoDiv.style.display = 'block';
            });
        }, 100); 
    });

    resultadoDiv.style.display = 'none';
    credencialDiv.style.display = 'none';
    descargarCredencialBtn.style.display = 'none'; 
});