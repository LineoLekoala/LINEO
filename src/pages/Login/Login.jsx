import './Login.css';
import logo from '../../assets/logo.png';
import { useState } from 'react';
import { login, signup } from '../../firebase';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (signState === "Sign In") {
        await login(email.trim(), password.trim());
        console.log("Login successful");
      } else {
        if (!name.trim()) throw new Error("Name is required for Sign Up");
        await signup(name.trim(), email.trim(), password.trim());
        console.log("Sign up successful");
      }
      navigate("/"); // redirect after successful auth
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleSignState = () => {
    setSignState(signState === "Sign In" ? "Sign Up" : "Sign In");
    setError("");
  };

  return (
    <div className='login'>
      <img src={logo} className='login-logo' alt="Logo" />
      <div className='login-form'>
        <h1>{signState}</h1>
        <form onSubmit={handleAuth}>
          {signState === "Sign Up" && (
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error-message">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? "Processing..." : signState}
          </button>
        </form>

        <div className="form-switch">
          {signState === "Sign In" ? (
            <p>
              New here? <span onClick={toggleSignState}>Sign Up Now</span>
            </p>
          ) : (
            <p>
              Already have an account? <span onClick={toggleSignState}>Sign In Now</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
