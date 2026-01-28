import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    const user = e.target.username.value;
    const pass = e.target.password.value;

    try {
      const res = await fetch('http://localhost:8081/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user, password: pass }),
      });
      const data = await res.json();

      if (data.success) {
        navigate('/dashboard');
      } else {
        alert('Login failed');
      }
    } catch (err) {
      alert('Error: ' + err);
    }
  };

  return (
    <form onSubmit={login}>
      <h2>Login</h2>
      <input name="username" placeholder="Username" />
      <br />
      <input name="password" type="password" placeholder="Password" />
      <br />
      <button type="submit">Login</button>
    </form>
  );
}
