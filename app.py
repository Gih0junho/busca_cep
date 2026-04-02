import requests
from flask import Flask, render_template, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')


@app.route('/api/consulta/<cep>')
def consulta_cep(cep):
    cep_formatado = ''.join(filter(str.isdigit, cep))

    if len(cep_formatado) != 8:
        return jsonify({"error": "CEP inválido"}), 400

    try:
        response = requests.get(f"https://viacep.com.br/ws/{cep_formatado}/json/")

        if response.status_code != 200:
            return jsonify({"error": "Erro ao consultar API"}), 500

        dados = response.json()

        if "erro" in dados:
            return jsonify({"error": "CEP não encontrado"}), 404

        return jsonify({
            "data": {
                "rua": dados.get("logradouro"),
                "bairro": dados.get("bairro"),
                "cidade": dados.get("localidade"),
                "estado": dados.get("uf"),
                "complemento": dados.get("complemento")
            }
        })

    except Exception:
        return jsonify({"error": "Erro ao buscar CEP"}), 500


if __name__ == '__main__':
    app.run(debug=True)