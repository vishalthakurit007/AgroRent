import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import axios from 'axios'; // ✅ Data bhejne wala dakiya

const Register = () => {
  const [role, setRole] = useState('kisan'); 
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    
    // 👇 ASLI KAAM: Ye line data ko MongoDB bhejegi
    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        name: name,
        email: email, 
        password: password,
        role: role,
      });

      // ✅ Agar safal hua, to ye wala message aayega:
      alert("✅ Registration Successful! Data Save ho gaya.");
      navigate('/login'); 

    } catch (err) {
      console.error(err);
      // ❌ Agar fail hua:
      alert("❌ Registration Failed! Shayad ye number pehle se hai.");
    }
  };

  return (
    <div style={{
      backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1920&auto=format&fit=crop')`,
      backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh',
      display: 'flex', justifyContent: 'center', alignItems: 'center'
    }}>
      
      <div className="card shadow-lg p-4" style={{
        width: '400px', backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '15px',
        borderTop: `5px solid ${role === 'kisan' ? '#198754' : '#0d6efd'}`
      }}>
        
        <div className="text-center mb-3">
          <div style={{
             backgroundColor: role === 'kisan' ? '#198754' : '#0d6efd',
             width: '70px', height: '70px', borderRadius: '50%', 
             display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto',
             color: 'white', fontSize: '35px'
          }}>
             {role === 'kisan' ? '🚜' : '💼'}
          </div>
          <h3 className={`mt-3 fw-bold ${role === 'kisan' ? 'text-success' : 'text-primary'}`}>
            {role === 'kisan' ? 'Kisan Registration' : 'Owner Registration'}
          </h3>
        </div>

        <div className="d-flex justify-content-center mb-4 gap-2 bg-light p-2 rounded">
            <button type="button" className={`btn btn-sm fw-bold flex-grow-1 ${role === 'kisan' ? 'btn-success text-white' : 'text-muted'}`} onClick={() => setRole('kisan')}>🚜 मैं किसान हूँ</button>
            <button type="button" className={`btn btn-sm fw-bold flex-grow-1 ${role === 'owner' ? 'btn-primary text-white' : 'text-muted'}`} onClick={() => setRole('owner')}>💼 सेवा प्रदाता</button>
        </div>

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label fw-bold">Pura Naam (Full Name)</label>
            <input type="text" className="form-control" placeholder="Ex: Vishal Thakur" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Mobile Number / Email</label>
            <input type="text" className="form-control" placeholder="Ex: 9142992421" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-4">
            <label className="form-label fw-bold">Password</label>
            <input type="password" className="form-control" placeholder="********" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className={`btn w-100 fw-bold py-2 shadow-sm ${role === 'kisan' ? 'btn-success' : 'btn-primary'}`}>✅ Register Karein</button>
        </form>

        <div className="text-center mt-4">
          <p className="small text-muted mb-1">Pehle se account hai?</p>
          <Link to="/login" className="text-decoration-none fw-bold text-success">Yahan Login Karein</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;