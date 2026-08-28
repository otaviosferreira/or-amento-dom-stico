import React, { useState, useEffect } from 'react';
import './App.css';

export default function OrcamentoDomestico() {

  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipo, setTipo] = useState('receita'); 
  const [categoria, setCategoria] = useState('Alimentação');
  const [data, setData] = useState('');


  const [transacoes, setTransacoes] = useState(() => {
    const dadosSalvos = localStorage.getItem('orcamento_transacoes');
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  });


  const [categoriaFiltro, setCategoriaFiltro] = useState('todas');


  const [erro, setErro] = useState('');


  useEffect(() => {
    localStorage.setItem('orcamento_transacoes', JSON.stringify(transacoes));
  }, [transacoes]);


  const formatarMoeda = (val) => {
    return val.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };


  const handleCadastrar = (e) => {
    e.preventDefault();

    const valorNum = parseFloat(valor);

    if (!descricao.trim()) {
      setErro('Informe a descrição da movimentação.');
      return;
    }

    if (isNaN(valorNum) || valorNum <= 0) {
      setErro('O valor deve ser um número maior que zero.');
      return;
    }

    if (!data) {
      setErro('Selecione uma data para o registro.');
      return;
    }

    setErro('');

    const novaTransacao = {
      id: Date.now(),
      descricao: descricao.trim(),
      valor: valorNum,
      tipo,
      categoria,
      data,
    };

    setTransacoes([novaTransacao, ...transacoes]);


    setDescricao('');
    setValor('');
    setTipo('receita');
    setCategoria('Alimentação');
    setData('');
  };

 const handleExcluir = (id) => {
    setTransacoes(transacoes.filter((t) => t.id !== id));
  };


  const transacoesFiltradas = transacoes.filter((t) => {
    if (categoriaFiltro === 'todas') return true;
    return t.categoria === categoriaFiltro;
  });


  const totalReceitas = transacoes
    .filter((t) => t.tipo === 'receita')
    .reduce((acc, t) => acc + t.valor, 0);

  const totalDespesas = transacoes
    .filter((t) => t.tipo === 'despesa')
    .reduce((acc, t) => acc + t.valor, 0);

  const saldo = totalReceitas - totalDespesas;

  return (
    <div className="container-main">
      <div className="orcamento-card">
        <h2>Controle de Orçamento Doméstico</h2>


        <form onSubmit={handleCadastrar} className="orcamento-form">
          <div className="campo-group">
            <label htmlFor="descricao">Descrição *</label>
            <input
              type="text"
              id="descricao"
              placeholder="Ex: Salário Mensal, Supermercado..."
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
            />
          </div>

          <div className="campos-linha">
            <div className="campo-group">
              <label htmlFor="valor">Valor (R$) *</label>
              <input
                type="number"
                id="valor"
                step="0.01"
                placeholder="0,00"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
              />
            </div>

            <div className="campo-group">
              <label htmlFor="tipo">Tipo *</label>
              <select
                id="tipo"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
              >
                <option value="receita">Receita</option>
                <option value="despesa">Despesa</option>
              </select>
            </div>
          </div>

          <div className="campos-linha">
            <div className="campo-group">
              <label htmlFor="categoria">Categoria *</label>
              <select
                id="categoria"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
              >
                <option value="Alimentação">Alimentação</option>
                <option value="Moradia">Moradia</option>
                <option value="Transporte">Transporte</option>
                <option value="Lazer">Lazer</option>
                <option value="Saúde">Saúde</option>
                <option value="Salário">Salário</option>
                <option value="Outros">Outros</option>
              </select>
            </div>

            <div className="campo-group">
              <label htmlFor="data">Data *</label>
              <input
                type="date"
                id="data"
                value={data}
                onChange={(e) => setData(e.target.value)}
              />
            </div>
          </div>

          {erro && <p className="mensagem-erro">{erro}</p>}

          <button type="submit" className="btn-cadastrar">
            Adicionar Movimentação
          </button>
        </form>


        <div className="painel-resumo">
          <div className="resumo-box item-receita">
            <span>Receitas</span>
            <strong>{formatarMoeda(totalReceitas)}</strong>
          </div>
          <div className="resumo-box item-despesa">
            <span>Despesas</span>
            <strong>{formatarMoeda(totalDespesas)}</strong>
          </div>
          <div
            className={`resumo-box item-saldo ${
              saldo >= 0 ? 'saldo-positivo' : 'saldo-negativo'
            }`}
          >
            <span>Saldo Atual</span>
            <strong>{formatarMoeda(saldo)}</strong>
          </div>
        </div>


        <div className="filtro-container">
          <label htmlFor="filtroCategoria">Filtrar por Categoria:</label>
          <select
            id="filtroCategoria"
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
          >
            <option value="todas">Todas as Categorias</option>
            <option value="Alimentação">Alimentação</option>
            <option value="Moradia">Moradia</option>
            <option value="Transporte">Transporte</option>
            <option value="Lazer">Lazer</option>
            <option value="Saúde">Saúde</option>
            <option value="Salário">Salário</option>
            <option value="Outros">Outros</option>
          </select>
        </div>


        <div className="tabela-container">
          {transacoesFiltradas.length === 0 ? (
            <p className="mensagem-vazia">Nenhuma movimentação registrada.</p>
          ) : (
            <div className="tabela-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Descrição</th>
                    <th>Categoria</th>
                    <th>Data</th>
                    <th>Valor</th>
                    <th>Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {transacoesFiltradas.map((t) => (
                    <tr key={t.id}>
                      <td className="col-descricao">{t.descricao}</td>
                      <td>
                        <span className="badge-categoria">{t.categoria}</span>
                      </td>
                      <td>{t.data.split('-').reverse().join('/')}</td>
                      <td
                        className={
                          t.tipo === 'receita' ? 'val-receita' : 'val-despesa'
                        }
                      >
                        {t.tipo === 'receita' ? '+ ' : '- '}
                        {formatarMoeda(t.valor)}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-excluir"
                          onClick={() => handleExcluir(t.id)}
                          title="Excluir movimentação"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}