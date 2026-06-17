const darkModeBtn = document.getElementById("darkModeBtn");

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

    });

}

const formulario = document.getElementById("contactForm");

if (formulario) {

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const mensagem = document.getElementById("mensagem").value;

        if (nome === "" || email === "" || mensagem === "") {

            alert("Preencha todos os campos.");

        } else {

            const novaMensagem = {

                nome: nome,
                email: email,
                mensagem: mensagem,
                data: new Date().toLocaleString()

            };

            let mensagens = JSON.parse(
                localStorage.getItem("mensagens")
            ) || [];

            mensagens.push(novaMensagem);

            localStorage.setItem(
                "mensagens",
                JSON.stringify(mensagens)
            );

            alert("Mensagem enviada com sucesso!");

            formulario.reset();

        }

    });

}

let tamanhoFonte = 16;

function aumentarFonte() {

    tamanhoFonte += 2;

    document.body.style.fontSize = tamanhoFonte + "px";

}

function diminuirFonte() {

    tamanhoFonte -= 2;

    document.body.style.fontSize = tamanhoFonte + "px";

}