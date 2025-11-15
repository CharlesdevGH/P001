const PASSWORD_CORRECTA = "09/04/2024";

const btn = document.getElementById("btn-acceder");
const input = document.getElementById("input-pass");
const error = document.getElementById("error");

input.addEventListener("input", (e) => {
    let valor = e.target.value;

    valor = valor.replace(/\D/g, "");

    if (valor.length > 2 && valor.length <= 4) {
        valor = valor.slice(0, 2) + "/" + valor.slice(2);
    } else if (valor.length > 4) {
        valor = valor.slice(0, 2) + "/" + valor.slice(2, 4) + "/" + valor.slice(4, 8);
    }

    e.target.value = valor;
});

btn.addEventListener("click", () => {
    if (input.value.trim() === PASSWORD_CORRECTA) {
        document.getElementById("pantalla-pass").style.display = "none";
        document.getElementById("contenido").style.display = "block";
    } else {
        error.textContent = "ᴄᴏɴᴛʀᴀꜱᴇÑᴀ ɪɴᴄᴏʀʀᴇᴄᴛᴀ. ɪɴᴛᴇɴᴛᴀ ᴏᴛʀᴀ ᴠᴇᴢ 💔";
    }
});