import React from "react";
import "./LoginForm.css";

function LoginForm() {
  return (

    <form className="login-card">
      <div className="login-form-wrapper"></div>
      <h1>Seja Bem Vindo!</h1>
      <input type="text" placeholder="usuário" />
      <input type="email" placeholder="email" />
      <input type="password" placeholder="senha" />
      <button type="submit">Entrar</button>
    </form>
  );
}

export default LoginForm;