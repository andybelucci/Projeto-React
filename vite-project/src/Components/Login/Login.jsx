import { FaUser, FaLock } from 'react-icons/fa'

import { useState } from 'react'

import './Login.css';

const Login = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        alert("Enviando os dados" + username + " - " + password);
        console.log("Login realizado:", { username, password });
    };

    return (
        <div>
            <div className="container">
                <form onSubmit={handleSubmit} className="login-form">
                    <h1>Acesse o sistema</h1>
                    <div className='input-field'>
                        <input
                            type="email"
                            placeholder='E-mail'
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            autoComplete="email"
                            required
                        />
                        <FaUser className="icon" />
                    </div>
                    <div className='input-field'>
                        <input
                            type="password"
                            placeholder='Senha'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                            required
                        />
                        <FaLock className="icon" />
                    </div>

                    <div className="recall-forget">
                        <label>
                            <input type="checkbox" />
                            Lembre de mim
                        </label>
                         <a href="#">Esqueci minha senha?</a>
                    </div>

                    <button type="submit">Entrar</button>

                    <div className="signup-link">
                        <p>Não tem uma conta? <a href="#">Cadastre-se</a></p>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login
