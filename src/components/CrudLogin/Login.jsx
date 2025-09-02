import { useState } from "react";
import "./Login.css"

export default function Login(){
    const [Usuarios, setUsuarios] = useState([]);
    const [UserForm, setUserForm] = useState({ id: null, nome: "", sobrenome: "", email: "", senha:""})

    function UserID(){
        return Date.now() + Math.floor(Math.random() * 1000);
    }

    function limpaForm(){
        setUserForm({id: null, nome: "", sobrenome: "", email: "", senha: "" })
    }

    function newUser(){
        const New = {
            id: UserID(),
            nome: UserForm.nome,
            sobrenome: UserForm.sobrenome,
            email: UserForm.email,
            senha: UserForm.senha,
        };

        setUsuarios([New, ...Usuarios]);
        setUserForm({ nome: "", sobrenome: "", email: "", senha:"" });
    }

    function atualizarUsuario(){
        setUsuarios(Usuarios.map((u) => (
            u.id === UserForm.id ? { ...u, 
                nome: UserForm.nome,
                sobrenome: UserForm.sobrenome,
                email: UserForm.email,
                senha: UserForm.senha, } : u
                )
            )
        );
        limpaForm();   
    }

    function onSubmit(e){
        e.preventDefault();
        if (UserForm.id == null) newUser();
        else atualizarUsuario();
    }

    function editarUsuario(Usuarios){
        setUserForm({
            id: Usuarios.id,
            nome: Usuarios.nome,
            sobrenome: Usuarios.sobrenome,
            email: Usuarios.email,
            senha: Usuarios.senha,
        })
    }

    function removeUser(id){
        setUsuarios(Usuarios.filter((u) => u.id !== id))
    }

    return(
        <section className="crud">
            <h2>Lista de Usuarios</h2>

        <form className="produto-form" onSubmit={onSubmit}>
            <div className="linha">
                <label>
                Nome
                <input
                name="nome"
                value={UserForm.nome}
                onChange={(e) => setUserForm({ ...UserForm, nome: e.target.value})}
                placeholder="Ex.: João"
                />
                </label>
                <label>
                    Sobrenome
                    <input
                    name="Sobrenome"
                    value={UserForm.sobrenome}
                    onChange={(e) => setUserForm({...UserForm, sobrenome: e.target.value})}
                    placeholder="Ex.: Pereira"
                    />
                </label>
                <label>
                    E-mail 
                    <input
                    name="Email"
                    value={UserForm.email}
                    onChange={(e) => setUserForm({...UserForm, email: e.target.value})}
                    placeholder="Exemplo@email.com"
                    />
                </label>
                <label>
                    Senha 
                    <input
                    type="password"
                    name="Senha"
                    value={UserForm.senha}
                    onChange={(e) => setUserForm({ ...UserForm, senha: e.target.value})}
                    placeholder="Digite sua senha"
                    />
                </label>
            </div>
            <div className="botoes">
                <button type="submit" className="btn primario">
                        {UserForm.id == null ? "Criar Usuario" : "Salvar alterações"}
                </button>

                {UserForm.id != null && (
                    <button type="button" className="btn secundario" onClick={limpaForm}>
                        Cancelar
                    </button>
                )}
            </div>
        </form>
        <div className="lista">
            {Usuarios.length === 0 ? (
                <p className="Vazio">Nenhum Usuario Cadastrado</p>
            ):(
                <ul>
                    {Usuarios.map((u) => (
                        <li key={u.id}>
                            <span>
                            {`${u.nome} ${u.sobrenome} — ${u.email}`}
                            </span>
                            <div className="acoes">
                                <button className="btn" onClick={() => editarUsuario(u)}>Editar</button>
                                <button className="btn perigo" onClick={() => removeUser(u.id)}>Remover</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    </section>
    )
}