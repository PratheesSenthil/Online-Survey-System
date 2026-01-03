import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
import axios from 'axios';
import swal from 'sweetalert';


export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [Conpassword, setConPassword] = useState('');
  const [newuser, setnewuser] = useState('');
  const [newpassword, setnewpassword] = useState('');
  const [newEmail, setnewEmail] = useState('');
  const [errorEmail, seterrorEmail] = useState(null);
  const [errorpass, seterrorpass] = useState(null);
  const [errorname, seterrorname] = useState(null);
  const [Signup, setSignup] = useState([]);
  const [signedup, setsignedup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3001/login')
      .then((res) => setSignup(res.data))
      .catch((error) => console.error("Error fetching users:", error.message));
  }, []);
  console.log(Signup);
  

  const handleLogin = (event) => {
    event.preventDefault();
    const checkusername = Signup.findIndex(user => 
      (user.username === username || user.email === username) && user.password === password
    );
    console.log(checkusername);
    

    if (checkusername > -1) {  
      localStorage.setItem("logeduser", JSON.stringify({ uname: Signup[checkusername].username, pwd: password }));
      navigate('/Home');
    } else {if(username==='admin'&& password==='admin@surveyhere'){
      localStorage.setItem("logeduser", JSON.stringify({ uname: 'admin', pwd: 'admin@surveyhere' }));
      navigate('/Admin');
    }else{
      swal({
        title: "Login Failed!",
        text: "Wrong username or password!",
        icon: "error",
        button: "Try Again",
      });
    }}
  };
  history.pushState(null, null, location.href);
window.onpopstate = function () {
    history.pushState(null, null, location.href);
};
  const handleSignIn = async (event) => {
    event.preventDefault();
    const modelEmail = /\S+@\S+\.\S+/;

    if (modelEmail.test(newEmail) && newpassword.length > 7 && newuser.length < 13) {
      seterrorEmail(null);
      seterrorpass(null);
      seterrorname(null);

      try {
        const res = await axios.get('http://localhost:3001/login');
        setSignup(res.data);

        const userfind = res.data.find(user => user.username === newuser);
        const findemail = res.data.find(user => user.email === newEmail);

        if (userfind) {
          alert("Username already exists");
          return;
        }
        if (findemail) {
          alert("Email already registered. Try logging in.");
          return;
        }
        if (Conpassword !== newpassword) {
          alert("Passwords must be the same");
          return;
        }

        await axios.post("http://localhost:3001/signup", { 
          email: newEmail,
          username: newuser,
          password: newpassword
        });

        alert("Signup successful! Please log in.");

        setConPassword("");
        setnewpassword("");
        setnewuser("");
        setnewEmail("");
        setsignedup(false); // Redirects to login form
        
        axios.get('http://localhost:3001/login')
      .then((res) => setSignup(res.data))
      .catch((error) => console.error("Error fetching users:", error.message));

      } catch (error) {
        console.error("Signup error:", error.message);
      }
    } else {
      if (!modelEmail.test(newEmail)) seterrorEmail("Please provide a valid email address");
      if (!(newpassword.length > 7)) seterrorpass("Minimum 8 characters required.");
      if (!(newuser.length < 13)) seterrorname("Please enter a maximum of 13 characters");
    }
  };

  return (
    <div className="page">
      <div className="head">
        <center><h1 style={{ color: "bisque" }}><i className="bi bi-bar-chart-steps" /> <b>SURVEY HERE</b></h1></center>
      </div>
      <div className="login">
        <div className="login-page">
          {!signedup ? (
            <div className="login-container">
              <div className="welcome-section">
                <h1>Welcome Back!</h1>
                <img src="https://img.freepik.com/free-vector/mobile-login-concept-illustration_114360-83.jpg" alt="Welcome" />
                <p>Your opinion matters. Log in to make your voice heard.</p>
              </div>
              <div className="form-section">
                <form onSubmit={handleLogin}>
                  <h2>Login</h2>
                  <div className="input-group">
                    <FaUser className="input-icon" />
                    <input
                      type="text"
                      placeholder="Username or E-mail"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>
                  <div className="input-group">
                    <FaLock className="input-icon" />
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="login-button">
                    Login
                  </button>
                  <p className="signup-text">
                    Not registered? <a href="/" onClick={(e) => { e.preventDefault(); setsignedup(true); }}>Sign up</a>
                  </p>
                </form>
              </div>
            </div>
          ) : (
            <div className="signup-container">
              <div className="form-section">
                <form onSubmit={handleSignIn}>
                  <h2>Sign up</h2>
                  <div className="input-group">
                    <FaEnvelope className="input-icon" />
                    <input
                      type="text"
                      placeholder="E-mail"
                      value={newEmail}
                      onChange={(e) => setnewEmail(e.target.value)}
                      required
                    />
                  </div>
                  {errorEmail && <p className='errorEmail'>{errorEmail}</p>}
                  <div className="input-group">
                    <FaUser className="input-icon" />
                    <input
                      type="text"
                      placeholder="Username"
                      value={newuser}
                      onChange={(e) => setnewuser(e.target.value)}
                      required
                    />
                  </div>
                  {errorname && <p className='errorEmail'>{errorname}</p>}
                  <div className="input-group">
                    <FaLock className="input-icon" />
                    <input
                      type="password"
                      placeholder="Password"
                      value={newpassword}
                      onChange={(e) => setnewpassword(e.target.value)}
                      required
                    />
                  </div>
                  {errorpass && <p className='errorEmail'>{errorpass}</p>}
                  <div className="input-group">
                    <FaLock className="input-icon" />
                    <input
                      type="password"
                      placeholder="Confirm Password"
                      value={Conpassword}
                      onChange={(e) => setConPassword(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="login-button">Sign Up</button>
                  <p className="signup-text">
                    Already signed up? <a href="/" onClick={(e) => { e.preventDefault(); setsignedup(false); }}>Login</a>
                  </p>
                </form>
              </div>
              <div className="welcome-section">
                <h1>Welcome!</h1>
                <img src="https://img.freepik.com/free-vector/mobile-login-concept-illustration_114360-83.jpg" alt="Welcome" />
                <p>Sign up today and make your voice heard!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
