import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; // ✅ API call ke liye

const Login = () => {
  const navigate = useNavigate();

  // Kisan Form States
  const [kisanEmail, setKisanEmail] = useState('');
  const [kisanPassword, setKisanPassword] = useState('');

  // Owner Form States
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerPassword, setOwnerPassword] = useState('');

  // 👇 COMMON LOGIN FUNCTION (Dono forms isko use karenge)
  const loginUser = async (email, password, expectedRole) => {
    try {
      // 1. Backend ko data bhejo
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email: email,
        password: password,
      });

      // 2. User ka data backend se aaya
      const user = res.data;

      // 3. Check: Kya Kisan wale form me Owner login kar raha hai? (Optional Safety)
      if (user.role !== expectedRole) {
        alert(`⚠️ अरे! आप एक "${user.role.toUpperCase()}" हैं, कृपया दूसरे वाले बॉक्स से लॉगिन करें।`);
        return;
      }

      // 4. ✅ SUCCESS: Data browser me save karein (Profile page ke liye zaroori)
      localStorage.setItem('user', JSON.stringify(user));

      alert(`✅ स्वागत है, ${user.name}!`);

      // 5. 👉 ROLE KE HISAAB SE REDIRECT
      if (user.role === 'kisan') {
        navigate('/'); // Kisan ko Home page par bhejo
      } else {
        navigate('/add'); // Owner ko Machine add karne wale page par
      }

    } catch (err) {
      console.error(err);
      alert("❌ Login Failed! मोबाइल नंबर या पासवर्ड गलत है।");
    }
  };

  // Button Handlers
  const handleKisanLogin = (e) => {
    e.preventDefault();
    loginUser(kisanEmail, kisanPassword, 'kisan');
  };

  const handleOwnerLogin = (e) => {
    e.preventDefault();
    loginUser(ownerEmail, ownerPassword, 'owner');
  };

  return (
    <div style={{
      backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1920&auto=format&fit=crop')`,
      backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      padding: '20px', flexWrap: 'wrap', gap: '40px'
    }}>

      {/* ============================== */}
      {/* 🚜 CARD 1: KISAN LOGIN (LEFT) */}
      {/* ============================== */}
      <div className="card shadow-lg p-4" style={{
        width: '380px', backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        borderRadius: '15px', borderTop: '5px solid #198754'
      }}>
        <div className="text-center mb-4">
          <div style={{
             backgroundColor: '#198754', width: '70px', height: '70px', borderRadius: '50%', 
             display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto'
          }}>
            <span style={{fontSize: '35px'}}>🚜</span>
          </div>
          <h3 className="mt-3 fw-bold text-success">Kisan Login</h3>
        </div>

        <form onSubmit={handleKisanLogin}>
          <div className="mb-3">
            <label className="form-label fw-bold">Mobile / Email</label>
            <input type="text" className="form-control" placeholder="Mobile Number"
              value={kisanEmail} onChange={(e) => setKisanEmail(e.target.value)} required />
          </div>
          <div className="mb-4">
            <label className="form-label fw-bold">Password</label>
            <input type="password" className="form-control" placeholder="********"
              value={kisanPassword} onChange={(e) => setKisanPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-success w-100 fw-bold py-2 shadow-sm">🚜 Kisan Login</button>
        </form>

        <div className="text-center mt-3">
            <Link to="/register" className="text-success small fw-bold text-decoration-none">नया किसान खाता बनाएं &rarr;</Link>
        </div>
      </div>

      {/* ============================== */}
      {/* 💼 CARD 2: OWNER LOGIN (RIGHT) */}
      {/* ============================== */}
      <div className="card shadow-lg p-4" style={{
        width: '380px', backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        borderRadius: '15px', borderTop: '5px solid #0d6efd'
      }}>
        <div className="text-center mb-4">
          <div style={{
             backgroundColor: '#0d6efd', width: '70px', height: '70px', borderRadius: '50%', 
             display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto'
          }}>
            <span style={{fontSize: '35px'}}>💼</span>
          </div>
          <h3 className="mt-3 fw-bold text-primary">Owner Login</h3>
        </div>

        <form onSubmit={handleOwnerLogin}>
          <div className="mb-3">
            <label className="form-label fw-bold">Owner Mobile / Email</label>
            <input type="text" className="form-control" placeholder="Mobile Number"
              value={ownerEmail} onChange={(e) => setOwnerEmail(e.target.value)} required />
          </div>
          <div className="mb-4">
            <label className="form-label fw-bold">Password</label>
            <input type="password" className="form-control" placeholder="********"
              value={ownerPassword} onChange={(e) => setOwnerPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary w-100 fw-bold py-2 shadow-sm">💼 Owner Login</button>
        </form>

        <div className="text-center mt-3">
            <Link to="/register" className="text-primary small fw-bold text-decoration-none">नया ओनर खाता बनाएं &rarr;</Link>
        </div>
      </div>

    </div>
  );
};

export default Login;