import { useNavigate } from "react-router-dom";

export default function Landing() {
  const nav = useNavigate();
  return (
    <div className="h-screen flex gap-6 justify-center items-center">
      <button onClick={()=>nav("/govt-login")}>Government Access</button>
      <button onClick={()=>nav("/citizen-register")}>Citizen Access</button>
    </div>
  );
}
