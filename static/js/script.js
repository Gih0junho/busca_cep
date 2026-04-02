function buscarCEP() {
    const cepInput = document.getElementById("cep");
    const numeroInput = document.getElementById("numero");
    const resultado = document.getElementById("resultado");

    let cep = cepInput.value.replace(/\D/g, "");
    const numero = numeroInput.value.trim();

    if (cep.length !== 8) {
        resultado.innerHTML = "<p>CEP inválido. Digite 8 números.</p>";
        return;
    }

    resultado.innerHTML = "<p>Buscando...</p>";

    fetch(`/api/consulta/${cep}`)
        .then(res => {
            if (!res.ok) throw new Error();
            return res.json();
        })
        .then(data => {
            if (data.error || !data.data) {
                resultado.innerHTML = `<p>${data.error || "CEP não encontrado"}</p>`;
                return;
            }

            const d = data.data;

            resultado.innerHTML = `
                <div class="card">
                    <p><strong>Endereço:</strong></p>
                    <p>
                        ${d.rua || "Rua não informada"}, ${numero || 's/n'}<br>
                        ${d.bairro || "Bairro não informado"}<br>
                        ${d.cidade || "Cidade não informada"} - ${d.estado || ""}
                    </p>

                    ${d.complemento ? `<p><strong>Complemento:</strong> ${d.complemento}</p>` : ''}
                </div>
            `;
        })
        .catch(() => {
            resultado.innerHTML = "<p>Erro ao buscar CEP</p>";
        });
}

// 🔥 EVENTO ENTER (CORRIGIDO)
document.getElementById("cep").addEventListener("keypress", function (ev) {
    if (ev.key === "Enter") {
        buscarCEP();
    }
});