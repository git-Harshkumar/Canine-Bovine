import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        const endpoint = isLogin ? "/api/auth/login" : "/api/auth/signup";
        try {
            const response = await axios.post(`http://localhost:5000${endpoint}`, { email, password });
            localStorage.setItem("token", response.data.token);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "An error occurred");
        }
    };

    return (
        <section className="login-section">
            <div className="login-container">
                <div className="login-box">
                    <h2>{isLogin ? "Welcome Back" : "Join Us"}</h2>
                    <p>{isLogin ? "Login to your account" : "Create a new account"}</p>

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="doglover@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <label>Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && <p className="error-msg">{error}</p>}

                        <button type="submit" className="login-btn">
                            {isLogin ? "Login" : "Sign Up"}
                        </button>
                    </form>

                    <p className="toggle-auth">
                        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                        <span onClick={() => setIsLogin(!isLogin)}>
                            {isLogin ? "Sign up now" : "Login here"}
                        </span>
                    </p>

                    <Link to="/" className="back-home">← Back to Home</Link>
                </div>
            </div>
        </section>
    );
};

export default Login;
