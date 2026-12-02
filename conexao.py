import mysql.connector

def conectar():
    return mysql.connector.connect(
        host="localhost",           # endereço do servidor MySQL
        user="root",                #usuario do banco de dados
        password="root@root",                #senha do MYSql  (altere se houver)
        database="achados_perdidos" #nome do banco criado no modulo 2
    )