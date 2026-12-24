# Cadastro de Clientes

![Tela do projeto](docs/screenshot.svg)

Sistema web simples para cadastrar e organizar clientes, feito como projeto de estudo e portfólio em HTML, CSS e JavaScript puro.

**Demonstração:** https://josefirmino6637-bit.github.io/cadastro-clientes/

## O que ele faz

- Painel com total de clientes, clientes ativos e novos clientes no mês
- Cadastro de cliente com nome, telefone/WhatsApp, e-mail, cidade/bairro, tipo (pessoa ou empresa), observações e data de cadastro automática
- Busca por nome, telefone ou cidade, sem precisar digitar acento
- Filtros por tipo e por status (ativo/inativo), com contador de resultados
- Editar cliente e excluir com confirmação
- Marcar cliente como ativo ou inativo
- Exportar a lista em planilha CSV no padrão do Excel brasileiro
- Restaurar os dados de exemplo (6 clientes fictícios, com telefones fictícios)
- Layout responsivo, azul e branco, com uma ação principal por vez e acessibilidade básica (rótulos nos campos)

## Como funciona

Os dados ficam salvos no `localStorage` do navegador, ou seja, só no aparelho de quem está usando. Todos os clientes de exemplo são fictícios.

## Limitação e próximo passo

Este é um projeto de estudo: não há login nem banco de dados real, então os dados não são compartilhados entre aparelhos. O próximo passo seria ligar o sistema a um banco de dados de verdade (como fiz no meu projeto de controle de estoque com Firebase), com login de operador.

## Autor

José Firmino — motorista de ônibus em transição para tecnologia, Tecnólogo em Análise e Desenvolvimento de Sistemas (UNISAN), buscando a primeira oportunidade em suporte de TI, infraestrutura ou desenvolvimento web.

- GitHub: https://github.com/josefirmino6637-bit
- Portfólio: https://josefirmino6637-bit.github.io/meu-primeiro-projeto-web/
