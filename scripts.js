/* =================================
   LOVE_KERNEL - CHUVA DIGITAL
================================= */

// Captura o canvas
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

// Configurações da animação
const tamanho = 18;
const larguraColuna = 12;
const caracteres = "010101010101";

// Variáveis do sistema
let colunas;
let gotas = [];

// Ajusta o tamanho da tela
function ajustarTela() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    colunas = Math.ceil(canvas.width / larguraColuna);

    // Cria as gotas iniciais
    gotas = Array.from({ length: colunas }, () => ({
        y: Math.random() * canvas.height,
        velocidade: 3.2 + Math.random() * 0.4,
        comprimento: 65 + Math.floor(Math.random() * 25)
    }));

    ctx.font = tamanho + "px monospace";
}

// Inicializa a tela
ajustarTela();

window.addEventListener("resize", ajustarTela);

// Função principal da animação
function desenharMatrix() {

    // Cria o efeito de rastro
    ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Percorre todas as colunas
    for (let i = 0; i < gotas.length; i++) {

        const gota = gotas[i];

        // Desenha os caracteres do rastro
        for (let j = 0; j < gota.comprimento; j++) {

            const caractere =
                caracteres[Math.floor(Math.random() * caracteres.length)];

            const posicaoY = gota.y - j * tamanho;

            if (posicaoY < 0 || posicaoY > canvas.height) {
                continue;
            }

            // Cabeça da gota mais brilhante
            if (j === 0) {
                ctx.fillStyle = "#00aa44";
            } else {
                const intensidade = Math.max(
                    0.25,
                    1 - j / gota.comprimento
                );

                ctx.fillStyle = `rgba(0, 100, 35, ${intensidade})`;
            }

            ctx.fillText(
                caractere,
                i * larguraColuna,
                posicaoY
            );
        }

        // Movimenta a gota
        gota.y += gota.velocidade;

        // Reinicia a gota ao sair da tela
        if (gota.y - gota.comprimento * tamanho > canvas.height) {

            gota.y = canvas.height;

            gota.velocidade = 3.2 + Math.random() * 0.4;

            gota.comprimento =
                65 + Math.floor(Math.random() * 25);
        }
    }

    // Continua a animação
    requestAnimationFrame(desenharMatrix);
}

// Inicia a chuva digital
desenharMatrix();