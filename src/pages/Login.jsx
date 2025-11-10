import React from "react";

const Login = () => {
  return (
    <div className="page">
      <h1>🔑 Login Pemain</h1>
      <form className="login-form">
        <div className="form-group">
          <label>Nama Pemain:</label>
          <input type="text" placeholder="Masukkan nama pemain" />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input type="password" placeholder="Masukkan password" />
        </div>
        <button type="submit">Masuk</button>
      </form>
    </div>
  );
};

export default Login;
