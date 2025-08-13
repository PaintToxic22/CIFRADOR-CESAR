document.addEventListener('DOMContentLoaded', function () {
    // Referencias a elementos DOM
    const textoInput = document.getElementById('texto');
    const desplazamientoInput = document.getElementById('desplazamiento');
    const desplazamientoSlider = document.getElementById('desplazamiento-slider');
    const desplazamientoValor = document.getElementById('desplazamiento-valor');
    const cifrarBtn = document.getElementById('cifrar');
    const descifrarBtn = document.getElementById('descifrar');
    const resultadoOutput = document.getElementById('resultado');
    const copiarBtn = document.getElementById('copiar');

    // Sincronizar el input y el slider
    desplazamientoInput.addEventListener('input', function () {
        const valor = parseInt(this.value) || 0;
        const valorAjustado = Math.max(1, Math.min(25, valor));
        this.value = valorAjustado;
        desplazamientoSlider.value = valorAjustado;
        desplazamientoValor.textContent = valorAjustado;
    });

    desplazamientoSlider.addEventListener('input', function () {
        const valor = parseInt(this.value);
        desplazamientoInput.value = valor;
        desplazamientoValor.textContent = valor;
    });

    // Función para cifrar el texto con el algoritmo César
    function cifrarCesar(texto, desplazamiento) {
        return texto.split('').map(caracter => {
            const codigoAscii = caracter.charCodeAt(0);
            if (codigoAscii >= 65 && codigoAscii <= 90) {
                return String.fromCharCode((codigoAscii - 65 + desplazamiento) % 26 + 65);
            } else if (codigoAscii >= 97 && codigoAscii <= 122) {
                return String.fromCharCode((codigoAscii - 97 + desplazamiento) % 26 + 97);
            } else if (caracter === 'ñ' || caracter === 'Ñ') {
                return caracter;
            } else if (caracter.match(/[áéíóúÁÉÍÓÚüÜ]/)) {
                return caracter;
            } else {
                return caracter;
            }
        }).join('');
    }

    // Función para descifrar el texto con el algoritmo César
    function descifrarCesar(texto, desplazamiento) {
        return cifrarCesar(texto, (26 - desplazamiento % 26) % 26);
    }

    // Evento para botón CIFRAR
    cifrarBtn.addEventListener('click', function () {
        const texto = textoInput.value;
        const desplazamiento = parseInt(desplazamientoInput.value);

        if (!texto) {
            animarElemento(textoInput, 'animate__shakeX');
            return;
        }

        const textoCifrado = cifrarCesar(texto, desplazamiento);
        animarResultadoConPromise(resultadoOutput, textoCifrado);

        animarElemento(this, 'animate__pulse');
        animarElemento(resultadoOutput, 'animate__fadeIn');
    });

    // Evento para botón DESCIFRAR
    descifrarBtn.addEventListener('click', function () {
        const texto = textoInput.value;
        const desplazamiento = parseInt(desplazamientoInput.value);

        if (!texto) {
            animarElemento(textoInput, 'animate__shakeX');
            return;
        }

        const textoDescifrado = descifrarCesar(texto, desplazamiento);
        animarResultadoConPromise(resultadoOutput, textoDescifrado);

        animarElemento(this, 'animate__pulse');
        animarElemento(resultadoOutput, 'animate__fadeIn');
    });

    // Evento para botón COPIAR
    copiarBtn.addEventListener('click', function () {
        const resultado = resultadoOutput.value;

        if (!resultado) return;

        navigator.clipboard.writeText(resultado)
            .then(() => {
                animarElemento(this, 'animate__pulse');
                const textoOriginal = this.textContent;
                this.textContent = '¡Copiado!';
                setTimeout(() => {
                    this.textContent = textoOriginal;
                }, 2000);
            })
            .catch(err => console.error('Error al copiar: ', err));
    });

    // Función para animar elementos con Animate.css
    function animarElemento(elemento, animacion) {
        elemento.classList.remove('animate__animated', 'animate__pulse', 'animate__shakeX', 'animate__fadeIn');
        void elemento.offsetWidth;
        elemento.classList.add('animate__animated', animacion);
    }

    // Función para animar letra por letra con Promises
    async function animarResultadoConPromise(elemento, textoFinal) {
        elemento.value = '';
        for (let i = 0; i < textoFinal.length; i++) {
            await new Promise(resolve => {
                let iteraciones = 3;
                let contador = 0;
                const interval = setInterval(() => {
                    const randomChar = String.fromCharCode(33 + Math.random() * 94);
                    elemento.value = elemento.value.slice(0, i) + randomChar + elemento.value.slice(i + 1);
                    contador++;
                    if (contador >= iteraciones) {
                        clearInterval(interval);
                        elemento.value = elemento.value.slice(0, i) + textoFinal[i] + elemento.value.slice(i + 1);
                        resolve();
                    }
                }, 30);
            });
        }
    }

    // Inicializar el valor del desplazamiento
    desplazamientoValor.textContent = desplazamientoSlider.value;
});
