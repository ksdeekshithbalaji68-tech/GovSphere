import { useNavigate } from "react-router-dom";

export default function CitizenRegister() {
  const nav = useNavigate();
  return (
    <div>
      <input placeholder="Name" />
      <select><option>State</option></select>
      <button onClick={()=>nav("/citizen")}>Continue</button>
    </div>
  );
}
