import React, { useState } from "react";
import "./login.css";

function Login() {
  // Switch between Login and Register
  const [isRegister, setIsRegister] = useState(false);

  // Password visibility
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register fields
  const [username, setUsername] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");

  const [message, setMessage] = useState("");

  // Password strength checker
  const getPasswordStrength = (password) => {
    if (!password) return "";

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return "Weak";
    if (score <= 4) return "Medium";

    return "Strong";
  };

  const passwordStrength = getPasswordStrength(registerPassword);

  // Switch form
  const switchMode = (mode) => {
    setMessage("");
    setIsRegister(mode);
    setShowLoginPassword(false);
    setShowRegisterPassword(false);
  };

  // Login submit
  const handleLogin = (e) => {
    e.preventDefault();

    if (!loginEmail || !loginPassword) {
      setMessage("Please complete all fields.");
      return;
    }

    setMessage("Demo login: authentication is not connected.");
  };

  // Register submit
  const handleRegister = (e) => {
    e.preventDefault();

    if (!username || !registerEmail || !registerPassword) {
      setMessage("Please complete all fields.");
      return;
    }

    if (registerPassword.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    setMessage("Demo registration: account creation is not connected.");
  };

  return (
    <div className="arya-page">

      {/* HEADER */}

      <header className="arya-header">

        <a href="/" className="arya-logo">
          <i className="bi bi-flower1"></i>

          <span>ARYA HERITAGE</span>
        </a>

        <nav className="arya-nav">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
        </nav>

        <div className="header-actions">

          <button
            className="header-login"
            onClick={() => switchMode(false)}
          >
            Login
          </button>

          <button
            className="header-signup"
            onClick={() => switchMode(true)}
          >
            Sign Up
          </button>

        </div>

      </header>


      {/* AUTHENTICATION CARD */}

      <main className="auth-main">

        <div className={`auth-card ${isRegister ? "register-mode" : ""}`}>

          {/* LOGIN FORM */}

          <section className="auth-form login-form">

            <div className="form-logo">
              <i className="bi bi-flower1"></i>
              <span>ARYA HERITAGE</span>
            </div>

            <h2>Login</h2>

            <p className="form-subtitle">
              Welcome back! Please sign in to your account.
            </p>

            <form onSubmit={handleLogin}>

              {/* EMAIL */}

              <div className="auth-input-group">

                <input
                  type="email"
                  placeholder="Email Address"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                />

                <i className="bi bi-envelope"></i>

              </div>


              {/* PASSWORD */}

              <div className="auth-input-group">
                <input
                  type={showLoginPassword ? "text" : "password"}
                  placeholder="Password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="auth-eye"
                  onClick={() =>
                    setShowLoginPassword(!showLoginPassword)
                  }
                  aria-label="Toggle password visibility"
                >
                  <i
                    className={
                      showLoginPassword
                        ? "bi bi-eye-slash"
                        : "bi bi-eye"
                    }
                  ></i>
                </button>

              </div>


              {/* FORGOT PASSWORD */}

              <div className="forgot-password">
                <a href="/forgot-password">
                  Forgot Password?
                </a>
              </div>


              <button className="auth-submit" type="submit">
                Login
              </button>

            </form>

            {message && !isRegister && (
              <p className="auth-message">{message}</p>
            )}

            <p className="switch-text">
              Don't have an account?

              <button onClick={() => switchMode(true)}>
                Sign Up
              </button>
            </p>

          </section>


          {/* REGISTER FORM */}

          <section className="auth-form register-form">

            <div className="form-logo">
              <i className="bi bi-flower1"></i>
              <span>ARYA HERITAGE</span>
            </div>

            <h2>Register</h2>

            <p className="form-subtitle">
              Create your account and join our heritage.
            </p>

            <form onSubmit={handleRegister}>

              {/* USERNAME */}

              <div className="auth-input-group">

                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />

                <i className="bi bi-person"></i>

              </div>


              {/* EMAIL */}

              <div className="auth-input-group">

                <input
                  type="email"
                  placeholder="Email Address"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  required
                />

                <i className="bi bi-envelope"></i>

              </div>


              {/* PASSWORD */}

              <div className="auth-input-group">

                <input
                  type={showRegisterPassword ? "text" : "password"}
                  placeholder="Password"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="auth-eye"
                  onClick={() =>
                    setShowRegisterPassword(!showRegisterPassword)
                  }
                  aria-label="Toggle password visibility"
                >
                  <i
                    className={
                      showRegisterPassword
                        ? "bi bi-eye-slash"
                        : "bi bi-eye"
                    }
                  ></i>
                </button>

              </div>


              {/* PASSWORD STRENGTH */}

              {registerPassword && (
                <div className="password-strength">

                  <div className="strength-bars">

                    <span className={passwordStrength.toLowerCase()}></span>

                    <span className={passwordStrength.toLowerCase()}></span>
                    <span className={passwordStrength.toLowerCase()}></span>

                  </div>

                  <p>
                    Password Strength:

                    <strong className={passwordStrength.toLowerCase()}>
                      {passwordStrength}
                    </strong>
                  </p>

                  <small>
                    Use at least 8 characters, uppercase, lowercase,
                    numbers and symbols.
                  </small>

                </div>
              )}


              <button className="auth-submit" type="submit">
                Create Account
              </button>

            </form>

            {message && isRegister && (
              <p className="auth-message">{message}</p>
            )}

            <p className="switch-text">
              Already have an account?

              <button onClick={() => switchMode(false)}>
                Sign In
              </button>
            </p>

          </section>


          {/* IMAGE PANEL */}

          <div className="auth-image-panel">

            <div className="auth-image-overlay"></div>

            <div className="image-panel-content">

              <span>ARYA HERITAGE</span>

              <div className="image-gold-line"></div>

              <h3>Tradition Woven Into Every Thread</h3>

              <p>
                Discover the beauty of traditional fashion,
                culture and timeless elegance.
              </p>

            </div>

          </div>

        </div>

      </main>


      {/* FOOTER */}

      <footer className="arya-footer">

        <div className="footer-top">

          <div className="footer-brand">

            <i className="bi bi-flower1"></i>

            <span>ARYA HERITAGE</span>

            <p>
              Tradition, Culture & Timeless Elegance.
            </p>

          </div>

          <div className="footer-links">

            <h5>Quick Links</h5>

            <a href="/">Home</a>
            <a href="/shop">Shop</a>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>

          </div>

          <div className="footer-links">

            <h5>Customer Service</h5>

            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
            <a href="/faq">FAQ</a>

          </div>

          <div className="footer-social">

            <h5>Follow Us</h5>

            <div className="social-icons">

              <a href="#" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="#" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="#" aria-label="Pinterest">
                <i className="bi bi-pinterest"></i>
              </a>

            </div>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 ARYA HERITAGE. All Rights Reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Login;