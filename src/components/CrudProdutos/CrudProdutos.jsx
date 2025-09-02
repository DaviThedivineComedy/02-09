import { useState } from "react";
import "./CrudProdutos.css";

export default function CrudProdutos() {
  const [Produtos, setProdutos] = useState([]);
  const [Form, setForm] = useState({ nome: "", preco: ""});

  function gerarID(){
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  function LimpaForm(){
    setForm({ id: null, nome: "", preco: ""})
  }

  function adcionarProduto(e){
    e.preventDefault();
    const novo = {
      id: gerarID(),
      nome: Form.nome,
      preco: Form.preco
    };

    console.log(novo)

    setProdutos([novo, ...Produtos]);
    setForm({ nome: "", preco: ""})
  }


  function editarProduto(produto){
    setForm({id: produto.id, nome: produto.nome, preco: produto.preco})
  }

  function removerProduto(id){
    setProdutos(Produtos.filter((p) => p.id !== id))
  }

  return (
    <section className="crud">
      <h2>Cadastro de Produtos</h2>

      <form className="produto-form" onSubmit={adcionarProduto}>
        <div className="linha">
          <label>
            Nome 
            <input
              name="nome"
              value={Form.nome}
              onChange={(e) => setForm({...Form, nome: e.target.value})}
              placeholder="Ex.: Teclado"
            />
          </label>


          <label>
            Preço (R$)
            <input
              name="Preço"
              value={Form.preco}
              onChange={(e) => setForm({...Form, preco: e.target.value})}
              placeholder="Ex.: 199.90"
            />
          </label>          
        </div>
        <div>
        <button type="submit" className="btn primario">
          {Form.id == null ? "adcionar produto" : "Salvar alterações"}
        </button>

        {Form.id != null && (
          <button type="button" className="btn secundario" onClick={LimpaForm}>
            Cancelar
          </button>
        )}
        </div>
      </form>

      <div className="lista">
        {Produtos.length === 0 ? (
          <p className="vazio"> Nenhum produto cadastrado</p>
        ):( 
          <ul>
            {Produtos.map((p) => (
              <li key={p.id}>
                <span>
            {p.nome} — {p.preco}
                </span>
                <div>
            <button className="btn" onClick={() => editarProduto(p)}>Editar</button>
            <button className="btn perigo" onClick={() => removerProduto(p.id)}>Remover produto</button>
                </div>
              </li>
          ))}
          </ul>
        )}

      </div>

    </section>
  );
}
