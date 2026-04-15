import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify'; 

const Home = () => {
  const [equipments, setEquipments] = useState([]);
  const [search, setSearch] = useState('');
  
  // 🌦️ Weather & Location States
  const [weather, setWeather] = useState(null);
  const [locationName, setLocationName] = useState('Detecting Location...');

  const user = JSON.parse(localStorage.getItem('user'));

  // 1. DATA FETCHING
  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/equipment/all');
      const dataWithTimer = res.data.map(item => ({
        ...item,
        secondsLeft: item.deliveryTime && !isNaN(item.deliveryTime) ? item.deliveryTime * 60 : 0
      }));
      setEquipments(dataWithTimer);
    } catch (err) { console.log("Error fetching data:", err); }
  };

  // 2. 🌦️ WEATHER FETCHING (Auto-Location)
  const fetchWeather = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const { latitude, longitude } = position.coords;
            try {
                // Get Weather Data
                const weatherRes = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
                setWeather(weatherRes.data.current_weather);

                // Get City Name (Free API)
                const cityRes = await axios.get(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
                setLocationName(cityRes.data.city || cityRes.data.locality || "Your Location");
                // toast.success(`📍 Location Found: ${cityRes.data.city || "Local Area"}`); // Optional Toast

            } catch (err) {
                console.log("Weather Error:", err);
                fetchDefaultWeather();
            }
        }, 
        (error) => {
            console.log("Location Denied:", error);
            toast.warn("⚠️ Location denied. Showing Chandigarh weather.");
            fetchDefaultWeather();
        });
    } else {
        fetchDefaultWeather();
    }
  };

  // Fallback Location (Chandigarh)
  const fetchDefaultWeather = async () => {
      try {
          const res = await axios.get('https://api.open-meteo.com/v1/forecast?latitude=30.73&longitude=76.77&current_weather=true');
          setWeather(res.data.current_weather);
          setLocationName("Chandigarh (Default)");
      } catch (err) { console.log(err); }
  };

  useEffect(() => { 
      fetchData(); 
      fetchWeather(); // 🚀 Weather Load Karega
  }, []);

  // 3. TIMER LOGIC
  useEffect(() => {
    const timer = setInterval(() => {
      setEquipments((prev) => prev.map((item) => {
          if (!item.available && item.secondsLeft > 0) return { ...item, secondsLeft: item.secondsLeft - 1 };
          return item;
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s) => `${Math.floor(s/60)}:${s%60 < 10 ? '0' : ''}${s%60}`;

  // 4. VOICE SEARCH
  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { toast.error("❌ Not Supported"); return; }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US'; 
    recognition.start();
    toast.info("🎤 Listening...");
    recognition.onresult = (e) => { setSearch(e.results[0][0].transcript); toast.success("Search Updated"); };
  };

  // 5. DELETE FUNCTION
  const handleDelete = async (id) => {
    if (window.confirm("Delete?")) {
        try { await axios.delete(`http://localhost:5000/api/equipment/delete/${id}`); setEquipments(p => p.filter(i => i._id !== id)); toast.success("Deleted"); } catch (err) { toast.error("Error"); }
    }
  };

  // 6. EDIT RENT FUNCTION
  const handleEditRent = async (id, oldRent) => {
      const newRent = prompt("New Rent:", oldRent);
      if (newRent) {
          try { await axios.put(`http://localhost:5000/api/equipment/update/${id}`, { rent: newRent }); setEquipments(p => p.map(i => i._id === id ? { ...i, rent: newRent } : i)); toast.success("Updated"); } catch (err) { toast.error("Error"); }
      }
  };

  // 7. STATUS TOGGLE FUNCTION
  const toggleStatus = async (id) => {
      try { await axios.put(`http://localhost:5000/api/equipment/status/${id}`); setEquipments(p => p.map(i => i._id === id ? { ...i, available: !i.available } : i)); toast.info("Status Changed"); } catch (err) { toast.error("Error"); }
  };

  const filteredEquipments = equipments.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.35)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1920&auto=format&fit=crop')`,
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed',
        minHeight: '100vh', width: '100%', overflowX: 'hidden'
    }}>

      {/* HERO SECTION */}
      <div className="text-white text-center p-5 mb-4" 
           style={{
             backgroundImage: 'url("https://images.unsplash.com/photo-1625246333195-58197bd47d26?q=80&w=1000&auto=format&fit=crop")',
             backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '450px', 
             display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
             textShadow: '2px 2px 8px black', boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
           }}>
        <h1 className="fw-bold display-3">🌾 <span className="rainbow-text">AgroSetu</span></h1>
        <h3 className="fw-bold mt-2">किसान का सम्मान, देश का अभिमान</h3>
        <p className="fs-5">अपनी मशीन किराए पर दें या लें, आसानी से।</p>

        <div className="d-flex align-items-center bg-white p-2 rounded-pill shadow w-75 mt-4" style={{maxWidth: '600px'}}>
            <span className="ps-3 pe-2 text-dark">🔍</span>
            <input type="text" placeholder="Search..." className="form-control border-0 shadow-none text-dark" style={{background: 'transparent'}} value={search} onChange={(e) => setSearch(e.target.value)} />
            <button className="btn btn-light rounded-circle ms-2" onClick={startVoiceSearch}>🎤</button>
        </div>
      </div>

      <div className="container pb-5">

        {/* 🌦️ SMART WEATHER WIDGET (ADDED HERE) */}
        {weather && (
            <div className="row justify-content-center mb-5">
                <div className="col-md-8">
                    <div className="weather-widget p-4 shadow d-flex flex-column flex-md-row align-items-center justify-content-between">
                        <div className="d-flex align-items-center mb-3 mb-md-0">
                            <div className="me-3 weather-icon-anim">
                                {weather.temperature > 25 ? '☀️' : (weather.temperature < 15 ? '❄️' : '⛅')}
                            </div>
                            <div className="text-start">
                                <h4 className="fw-bold mb-0">📍 {locationName}</h4>
                                <h1 className="display-4 fw-bold mb-0">{weather.temperature}°C</h1>
                                <p className="mb-0 opacity-75">हवा: {weather.windspeed} km/h</p>
                            </div>
                        </div>
                        <div className="text-center text-md-end border-start border-white ps-md-4 pt-3 pt-md-0" style={{borderColor: 'rgba(255,255,255,0.3)'}}>
                            <h5 className="fw-bold">🌱 आज की सलाह:</h5>
                            <p className="small mb-0" style={{maxWidth: '250px'}}>
                                {weather.temperature > 30 
                                    ? "धूप तेज़ है, कृपया खेतों में नमी बनाए रखें।" 
                                    : (weather.temperature < 15 ? "ठंड बढ़ रही है, पाले से फसलों को बचाएं।" : "मौसम शानदार है, बुवाई या कटाई के लिए उत्तम समय।")}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* SERVICES SECTION */}
        <div className="row mb-5 text-center">
            <h2 className="fw-bold mb-4" style={{color: 'var(--text-color)'}}>Our Comprehensive Services</h2>
            <div className="col-md-4 mb-3">
                <div className="p-4 shadow rounded-4 h-100" style={{background: 'var(--card-bg)', color: 'var(--text-color)', border: '1px solid var(--border-color)'}}>
                    <div className="display-4 mb-3 rainbow-icon">🚜</div>
                    <h4 className="fw-bold">Equipment Rental</h4>
                    <p className="small opacity-75">Access modern farming equipment at affordable rates.</p>
                </div>
            </div>
            <div className="col-md-4 mb-3">
                <div className="p-4 shadow rounded-4 h-100" style={{background: 'var(--card-bg)', color: 'var(--text-color)', border: '1px solid var(--border-color)'}}>
                    <div className="display-4 mb-3 rainbow-icon">👥</div>
                    <h4 className="fw-bold">Labour Hiring</h4>
                    <p className="small opacity-75">Connect with skilled agricultural workers easily.</p>
                </div>
            </div>
            <div className="col-md-4 mb-3">
                <div className="p-4 shadow rounded-4 h-100" style={{background: 'var(--card-bg)', color: 'var(--text-color)', border: '1px solid var(--border-color)'}}>
                    <div className="display-4 mb-3 rainbow-icon">🛡️</div>
                    <h4 className="fw-bold">24/7 Support</h4>
                    <p className="small opacity-75">Round-the-clock support for all your farming needs.</p>
                </div>
            </div>
        </div>
        
        {/* MACHINES HEADER */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h3 className="shadow-sm" style={{fontWeight: 'bold', backgroundColor: 'var(--card-bg)', padding: '10px 30px', borderRadius: '50px', display: 'inline-block', color: 'var(--text-color)'}}>
                🚜 <span className="rainbow-text">Available Machines for Rent</span>
            </h3>
        </div>
        
        {/* MACHINE LIST */}
        {filteredEquipments.length === 0 ? (
          <div className="alert alert-warning text-center p-5 shadow rounded-4"><h4>📭 कोई मशीन नहीं मिली!</h4></div>
        ) : (
          <div className="row">
            {filteredEquipments.map((item) => (
              <div className="col-md-4 mb-4" key={item._id}>
                <div className="card shadow-lg h-100 border-0 overflow-hidden" style={{backgroundColor: 'var(--card-bg)', color: 'var(--text-color)'}}>
                  <div className="position-relative" style={{height: '220px'}}>
                      <img src={item.image} className="w-100 h-100" style={{objectFit: 'cover'}} alt={item.name} onError={(e) => {e.target.onerror=null; e.target.src="https://via.placeholder.com/300"}} />
                      {user && user._id === item.owner && (
                        <div className="position-absolute top-0 end-0 m-2">
                            <button className="btn btn-light btn-sm me-1 shadow rounded-circle" onClick={() => handleEditRent(item._id, item.rent)}>✏️</button>
                            <button className="btn btn-light btn-sm me-1 shadow rounded-circle" onClick={() => toggleStatus(item._id)}>🔄</button>
                            <button className="btn btn-danger btn-sm shadow rounded-circle" onClick={() => handleDelete(item._id)}>🗑️</button>
                        </div>
                      )}
                  </div>
                  <div className="card-body">
                    <h5 className="fw-bold">{item.name} <span className="badge bg-secondary ms-1">{item.category}</span></h5>
                    <div className="mb-3">
                        {item.available ? <span className="badge bg-success">✅ Available</span> : <span className="badge bg-warning text-dark">🚚 On The Way</span>}
                    </div>
                    {!item.available && (
                          <div className="alert alert-warning p-1 text-center small fw-bold">
                             ⏱ {formatTime(item.secondsLeft)}
                             <div className="progress mt-1" style={{height: '4px'}}><div className="progress-bar bg-warning" style={{width: `${(item.secondsLeft / (item.deliveryTime * 60)) * 100}%`}}></div></div>
                          </div>
                    )}
                    <p className="small opacity-75">{item.description}</p>
                    <h4 className="text-primary fw-bold">₹{item.rent} <span className="fs-6 opacity-75">/ day</span></h4>
                  </div>
                  <div className="card-footer bg-transparent border-0 pb-3">
                      {item.available ? <a href={`tel:${item.mobile}`} className="btn btn-success w-100 fw-bold rounded-pill">📞 Call Owner</a> : <button className="btn btn-secondary w-100 fw-bold rounded-pill" disabled>🚫 Booked</button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* STATS BOX */}
        <div className="row mt-5 text-center stats-box mx-2">
            <div className="col-md-3 mb-2">
                <div className="display-5 mb-2 rainbow-icon">🚜</div>
                <h3 className="fw-bold">500+</h3>
                <p className="mb-0">Equipment</p>
            </div>
            <div className="col-md-3 mb-2">
                <div className="display-5 mb-2 rainbow-icon">👥</div>
                <h3 className="fw-bold">1000+</h3>
                <p className="mb-0">Farmers</p>
            </div>
            <div className="col-md-3 mb-2">
                <div className="display-5 mb-2 rainbow-icon">✅</div>
                <h3 className="fw-bold">2500+</h3>
                <p className="mb-0">Bookings</p>
            </div>
            <div className="col-md-3 mb-2">
                <div className="display-5 mb-2 rainbow-icon">⭐</div>
                <h3 className="fw-bold">98%</h3>
                <p className="mb-0">Satisfaction</p>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Home;