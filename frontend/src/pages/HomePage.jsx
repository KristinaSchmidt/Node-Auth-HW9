import { useSelector } from "react-redux";

export default function HomePage(){
  const { token, email } = useSelector(s=>s.auth);
  return (
    <div style={{maxWidth:480, margin:"24px auto"}}>
      {token ? (
        <p>You are logged in as <b>{email}</b>.</p>
      ) : (
        <p>Welcome! Please register or login.</p>
      )}
    </div>
  );
}