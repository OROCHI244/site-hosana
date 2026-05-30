const inicioOracao = new Date("2025-03-23T00:00:00");
const inicioNamoro = new Date("2026-03-23T00:00:00");

function atualizarContadores() {

    const agora = new Date();

    // ORAÇÃO
    const diffOracao = agora - inicioOracao;

    const diasOracao = Math.floor(diffOracao / (1000 * 60 * 60 * 24));

    document.getElementById("contadorOracao").innerHTML =
    `🙏 Nossa caminhada com Deus começou há:<br>${diasOracao} dias ❤️`;

    // NAMORO
    const diffNamoro = agora - inicioNamoro;

    const diasNamoro = Math.floor(diffNamoro / (1000 * 60 * 60 * 24));

    const horasNamoro = Math.floor(
        (diffNamoro % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutosNamoro = Math.floor(
        (diffNamoro % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const segundosNamoro = Math.floor(
        (diffNamoro % (1000 * 60))
        / 1000
    );

    document.getElementById("contadorNamoro").innerHTML =
    `❤️ Nossa história como casal começou há:<br>${diasNamoro} dias, ${horasNamoro} horas, ${minutosNamoro} minutos e ${segundosNamoro} segundos`;
}

setInterval(atualizarContadores, 1000);
atualizarContadores();

function mostrarMensagem() {

    document
        .querySelector(".envelope-real")
        .classList.add("abrir");

    setTimeout(() => {

        document
            .getElementById("surpresa")
            .style.display = "flex";

    }, 1200);

    const musica =
        document.getElementById("musica");

    musica.play().catch(() => {});

    // Explosão inicial de corações
    for(let i = 0; i < 50; i++){

        setTimeout(() => {

            criarCoracao();

        }, i * 120);

    }

    // Chuva contínua
    window.chuvaCoracoes = setInterval(
        criarCoracao,
        500
    );
}
function fecharMensagem() {
    document.getElementById("surpresa").style.display = "none";
}
for(let i = 0; i < 120; i++){

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";

    document.getElementById("stars").appendChild(star);
}
function criarCoracao(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.animationDuration =
        (Math.random() * 3 + 3) + "s";

    document
        .getElementById("hearts-container")
        .appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}