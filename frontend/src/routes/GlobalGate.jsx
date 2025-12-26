import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function GlobalGate() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const nav = useNavigate();

  const submit = () => {
    if (u === "hackathon_project" && p === "jumbo_elephant") {
      nav("/home");
    } else {
      alert("Invalid access");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="p-6 border rounded w-80">
        <input placeholder="Username" onChange={e=>setU(e.target.value)} />
        <input placeholder="Password" type="password" onChange={e=>setP(e.target.value)} />
        <button onClick={submit}>Enter</button>
      </div>
    </div>
  );
}
