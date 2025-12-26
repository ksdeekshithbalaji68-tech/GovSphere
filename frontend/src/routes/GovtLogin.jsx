import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function GovtLogin() {
  const [u,p] = [useState(""),useState("")];
  const nav = useNavigate();

  const login = () => {
    if (u[0] === "goindia" && p[0] === "indiago123") {
      nav("/govt");
    } else alert("Invalid credentials");
  };

  return (
    <div>
      <input placeholder="Username" onChange={e=>u[1](e.target.value)} />
      <input type="password" placeholder="Password" onChange={e=>p[1](e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}
