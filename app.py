from flask import Flask, request, jsonify
from flask_cors import CORS
from conexao import conectar

app = Flask(__name__)
CORS(app)               # libera o acesso do frontend HTML/JS

#[R] READ - Listar todos os itens cadastrados
@app.route('/itens', methods=["GET"])
def listar_itens():
        
        conn = conectar()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("SELECT * FROM itens ORDER BY id DESC")
        lista = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(lista), 200

@app.route('/itens', methods=["POST"])
def criar_item():
        dados = request.get_json()

        if not dados.get("titulo") or not dados.get("local_encontrado"):
            return jsonify({"erro": "titulo e local sao obrigatorios!"}), 400
        
        conn=conectar()
        cursor = conn.cursor()

        sql = """INSERT INTO itens (titulo, descricao, local_encontro, data_encontro) VALUES (%s, %s, %s, %s)"""

        valores = (dados["titulo"], dados.get("descricao"), dados["local_encontrado"], dados["data_encontro"])
        cursor.execute(sql, valores)
        conn.commit()
        novo_id = cursor.lastrowid
        cursor.close()
        conn.close()
        return jsonify({"mensagem": "Item cadastrado", "id": novo_id}), 201
#[U] UPDATE - REGISTRAR A DEVOLUÇÃO DE UM ITEM PELO ID

@app.route("/itens/<int:id>/devolver", methods=["PUT"])
def devolver_item(id):
    dados = request.get_json()
    retirado_por = dados.get("retirado_por")

    if not retirado_por:
        return jsonify({"erro": "informe o nome de quem retirou o item"}), 400

    conn = conectar()
    cursor = conn.cursor()

    sql = """UPDATE itens
    SET status = 'devolvido', retirado_por = %s
    WHERE id = %s
    """

    cursor.execute(sql, (retirado_por, id))
    conn.commit()

    linhas_afetadas = cursor.rowcount
    cursor.close()
    conn.close()

    if linhas_afetadas == 0:
        return jsonify({"erro": "Item não encontrado"}), 404

    return jsonify({"mensagem": "devolução registrada com sucesso!"}), 200

#[D] DELETE - excluir um registro incorreto pelo ID
@app.route("/itens/<int:id>", methods=["DELETE"])
def excluir_item(id):
    conn = conectar()
    cursor = conn.cursor()

    sql = "DELETE FROM itens WHERE id = %s"
    cursor.execute(sql, (id,))
    conn.commit()

    linhas_afetadas = cursor.rowcount
    cursor.close()
    conn.close()

    if linhas_afetadas == 0:
        return jsonify({"erro": "Item não encontrado"}), 404
    return jsonify({"mensagem": "Item excluído com sucesso!"}), 200

if __name__ == "__main__":
    app.run(debug=True, port=5000)