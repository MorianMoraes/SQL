create database achados_perdidos;
use achados_perdidos;

create table itens (
id int auto_increment primary key,
titulo varchar(100) not null,
descricao text,
local_encontrado varchar(100) not null,
data_encontro date not null,
status enum ('disponivel', 'devolvido') not null default 'disponivel',
retirado_por varchar(100) default null
);

-- inserindo registros iniciais para testar a leitura (read)

insert into itens (titulo, descricao, local_encontrado, data_encontro) values
('garrafa termica azul', 'marca stanley com adesivo de foguete', 'quadra de esportes', '2026-11-20'),
('caderno de calculo', ' capa preta, espiral, sem nome', 'laboratorio 03', '2026-11-21'),
('casaco moletom cinza', 'tamanho M, encontrado na cadeira', 'auditorio', '2026-11-22');

SHOW DATABASES;