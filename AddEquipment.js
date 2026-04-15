import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
// 👇 1. Toastify Import kiya
import { toast } from 'react-toastify';

const AddEquipment = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Form States
  const [form, setForm] = useState({
    name: '',
    category: 'Tractor',
    description: '',
    rentPerDay: '', 
    mobile: '',
    deliveryTime: '', 
  });

  const [image, setImage] = useState(''); 

  // 1. Check Login User
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setForm(prev => ({ ...prev, mobile: parsedUser.email }));
    } else {
      // 👇 Alert ki jagah Toast Error
      toast.error("🔒 Pehle Login karein!");
      navigate('/login');
    }
  }, [navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // 2. Photo Upload Logic
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 50000000) { // 50MB Limit
        toast.warning("⚠️ File size bohot bada hai (50MB se kam rakhein).");
        return;
    }

    if (!file.type.startsWith('image/')) {
        toast.error("❌ Kripya sirf Photo (Image) chunein.");
        return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
        setImage(reader.result); 
    };
  };

  // 3. REMOVE PHOTO LOGIC
  const handleRemoveImage = () => {
      setImage(''); 
      document.getElementById('fileInput').value = ''; 
      toast.info("🗑️ Photo hata di gayi.");
  };

  // 4. Submit Logic
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
        toast.warning("📷 Kripya machine ki photo lagayein!");
        return;
    }

    try {
        setLoading(true);
        await axios.post('http://localhost:5000/api/equipment/add', {
            owner: user._id, 
            name: form.name,
            rent: form.rentPerDay,
            category: form.category,
            mobile: form.mobile,
            image: image,
            description: `${form.description} (Delivery Time: ${form.deliveryTime})` 
        });

        // 👇 Success Toast
        toast.success("✅ Equipment Added Successfully!");
        navigate('/'); 
    } catch (err) {
        console.error(err);
        toast.error("❌ Error: Shayad photo bohot badi hai ya server band hai.");
    }
    setLoading(false);
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
            <div className="card shadow-lg border-0 rounded-4">
                <div className="card-header bg-success text-white text-center py-3" 
                     style={{borderTopLeftRadius: '15px', borderTopRightRadius: '15px'}}>
                    <h4 className="mb-0 fw-bold">📝 Add New Equipment</h4>
                </div>
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>
                        
                        <div className="mb-3">
                            <label className="fw-bold text-secondary">Machine Name</label>
                            <input name="name" className="form-control" placeholder="Ex: Mahindra 575" onChange={handleChange} required />
                        </div>
                        
                        <div className="mb-3">
                            <label className="fw-bold text-secondary">Category</label>
                            <select name="category" className="form-select" onChange={handleChange}>
                                <option>Tractor</option>
                                <option>Harvester</option>
                                <option>Rotavator</option>
                                <option>Thresher</option>
                                <option>Pump</option>
                                <option>Trolley</option>
                                <option>Seed Drill</option>
                                <option>Spray Machine</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div className="mb-3">
                             <label className="fw-bold text-secondary">Delivery Time</label>
                             <input name="deliveryTime" className="form-control" placeholder="Ex: 2 Hours, 1 Day" onChange={handleChange} required />
                        </div>

                        <div className="mb-3">
                             <label className="fw-bold text-secondary">Mobile Number</label>
                             <input name="mobile" className="form-control" value={form.mobile} onChange={handleChange} required />
                        </div>

                        <div className="mb-3">
                            <label className="fw-bold text-secondary">Description</label>
                            <textarea name="description" className="form-control" placeholder="Details about machine..." onChange={handleChange} required />
                        </div>

                        <div className="row mb-4">
                            <div className="col-md-6 mb-3">
                                <label className="fw-bold text-secondary">Rent (₹ Per Hour)</label>
                                <input name="rentPerDay" type="number" className="form-control" placeholder="Ex: 500" onChange={handleChange} required />
                            </div>
                            
                            <div className="col-md-6">
                                <label className="fw-bold text-secondary">Machine Photo 📷</label>
                                <input id="fileInput" type="file" className="form-control" accept="image/*" onChange={handleImageUpload} />
                            </div>
                        </div>

                        {/* PREVIEW WITH REMOVE BUTTON */}
                        {image && (
                            <div className="text-center mb-4 position-relative" style={{display: 'inline-block'}}>
                                <img src={image} alt="Preview" className="shadow-sm" style={{height: '200px', borderRadius: '15px', border: '3px solid #198754'}} />
                                
                                <button 
                                    type="button"
                                    onClick={handleRemoveImage}
                                    className="btn btn-danger btn-sm position-absolute top-0 end-0 rounded-circle shadow"
                                    style={{transform: 'translate(50%, -50%)', width: '35px', height: '35px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}
                                >
                                    ❌
                                </button>
                            </div>
                        )}
                        
                        <button className="btn btn-success w-100 fw-bold py-2 fs-5 shadow-lg" disabled={loading} style={{borderRadius: '50px'}}>
                             {loading ? "Saving..." : "✅ Submit Listing"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AddEquipment;