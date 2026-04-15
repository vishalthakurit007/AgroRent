import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // ✅ Photo upload ke liye zaroori hai

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false); // Loading state for photo

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  // 👇 PHOTO UPLOAD LOGIC
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2000000) { // 2MB limit
        alert("Photo size too big! Please use < 2MB photo.");
        return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    reader.onloadend = async () => {
        setLoading(true);
        try {
            // Backend API call
            const res = await axios.put('http://localhost:5000/api/auth/update-profile', {
                id: user._id,
                profilePic: reader.result 
            });

            // Update LocalStorage & State
            localStorage.setItem('user', JSON.stringify(res.data));
            setUser(res.data); 
            alert("✅ Profile Photo Updated!");
        } catch (err) {
            console.error(err);
            alert("❌ Upload Failed.");
        }
        setLoading(false);
    };
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    alert("Logged Out Successfully!");
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div style={{
      backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1920&auto=format&fit=crop')`,
      backgroundSize: 'cover', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'
    }}>
      
      <div className="card shadow-lg p-5 text-center" style={{
         width: '450px', 
         backgroundColor: 'rgba(255, 255, 255, 0.95)', 
         borderRadius: '20px',
         borderTop: `10px solid ${user.role === 'kisan' ? '#198754' : '#0d6efd'}`
      }}>
        
        {/* 🔥 Profile Photo Section (Camera Added) */}
        <div style={{ position: 'relative', width: '120px', margin: '0 auto' }}>
            
            {/* Photo Circle */}
            <div style={{
                width: '120px', height: '120px', 
                borderRadius: '50%', overflow: 'hidden', 
                border: `4px solid ${user.role === 'kisan' ? '#198754' : '#0d6efd'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: user.role === 'kisan' ? '#198754' : '#0d6efd',
                color: 'white',
                boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
            }}>
                {user.profilePic ? (
                    <img src={user.profilePic} alt="Profile" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                ) : (
                    <span style={{fontSize: '50px'}}>{user.role === 'kisan' ? '🌾' : '💼'}</span>
                )}
            </div>

            {/* 📷 Camera Button */}
            <label htmlFor="fileInput" style={{
                position: 'absolute', bottom: '5px', right: '5px',
                backgroundColor: '#333', color: 'white',
                width: '35px', height: '35px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                border: '2px solid white', zIndex: 10
            }}>
                📷
            </label>
            <input 
                type="file" id="fileInput" accept="image/*" 
                style={{display: 'none'}} 
                onChange={handleImageUpload} 
            />
        </div>
        
        {loading && <p className="text-muted small mt-2">Uploading...</p>}

        {/* Name */}
        <h2 className="mt-4 fw-bold text-dark">{user.name.toUpperCase()}</h2>
        
        {/* Badge */}
        <span className={`badge ${user.role === 'kisan' ? 'bg-success' : 'bg-primary'} p-2 px-3 mb-4 rounded-pill`}>
          {user.role === 'kisan' ? 'KISAN ACCOUNT' : 'OWNER ACCOUNT'}
        </span>

        {/* Details Box */}
        <div className="text-start bg-light p-4 rounded shadow-sm border mb-4">
            <p className="mb-2" style={{fontSize: '18px'}}>
                <strong>📞 Mobile:</strong> {user.email}
            </p>
            <p className="mb-0 text-muted small">
                <strong>📅 Member Since:</strong> {new Date(user.createdAt).toLocaleDateString()}
            </p>
        </div>

        {/* Action Buttons */}
        <div className="d-grid gap-3">
            {user.role === 'kisan' ? (
                // 🚜 Kisan Button -> Home Page
                <button 
                    onClick={() => navigate('/')} 
                    className="btn btn-success fw-bold py-2 shadow-sm"
                    style={{fontSize: '18px'}}
                >
                    🔍 Kheti ka Saman Dhundhein
                </button>
            ) : (
                // 💼 Owner Button -> Add Page
                <button 
                    onClick={() => navigate('/add')} 
                    className="btn btn-primary fw-bold py-2 shadow-sm"
                    style={{fontSize: '18px'}}
                >
                    ➕ Naya Saman Kiraye Par Dein
                </button>
            )}
            
            <button onClick={handleLogout} className="btn btn-outline-danger fw-bold shadow-sm">
               🚪 Logout (Sign Out)
            </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;