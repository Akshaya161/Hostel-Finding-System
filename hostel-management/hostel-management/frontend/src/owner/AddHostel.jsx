import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBuilding, FaSave, FaImage, FaTimes } from 'react-icons/fa';
import hostelService from '../services/hostelService';
import api from '../services/api';

const AddHostel = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    description: '',
    facilities: '',
    minPrice: '',
    maxPrice: '',
  });
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    if (images.length + files.length > 5) {
      setError('Maximum 5 images allowed');
      return;
    }

    setUploading(true);
    setError('');

    try {
      const uploadedUrls = [];
      
      for (const file of files) {
        const formData = new FormData();
        formData.append('image', file);

        const response = await api.post('/upload/single', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });

        uploadedUrls.push(response.data.data.url);
      }

      setImages([...images, ...uploadedUrls]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload images');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const hostelData = {
        name: formData.name,
        location: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
        },
        description: formData.description,
        facilities: formData.facilities.split(',').map((f) => f.trim()).filter((f) => f),
        images: images,
        priceRange: {
          min: Number(formData.minPrice),
          max: Number(formData.maxPrice),
        },
      };

      await hostelService.createHostel(hostelData);
      alert('Hostel created successfully! Awaiting admin approval.');
      navigate('/owner/manage-hostels');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create hostel');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="card">
          <div className="flex items-center space-x-3 mb-6">
            <FaBuilding className="text-3xl text-primary" />
            <h1 className="text-2xl font-bold">Add New Hostel</h1>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Hostel Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input-modern"
                placeholder="Enter hostel name"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="input-modern"
                  placeholder="e.g., Mumbai"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="input-modern"
                  placeholder="e.g., Maharashtra"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="input-modern"
                placeholder="Enter complete address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Pincode
              </label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                className="input-modern"
                placeholder="e.g., 400001"
                maxLength="6"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="input-modern"
                rows="4"
                placeholder="Describe your hostel, amenities, and nearby facilities..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Facilities (comma separated)
              </label>
              <input
                type="text"
                name="facilities"
                value={formData.facilities}
                onChange={handleChange}
                className="input-modern"
                placeholder="WiFi, AC, Parking, Laundry, Gym, etc."
              />
              <p className="text-xs text-slate-500 mt-1">
                Separate each facility with a comma
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                <FaImage className="inline mr-2" />
                Hostel Images (Max 5)
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="input-field"
                disabled={uploading || images.length >= 5}
              />
              {uploading && (
                <p className="text-sm text-blue-600 mt-2">Uploading images...</p>
              )}
              
              {images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                  {images.map((url, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={url}
                        alt={`Hostel ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Min Price (₹) *
                </label>
                <input
                  type="number"
                  name="minPrice"
                  value={formData.minPrice}
                  onChange={handleChange}
                  className="input-modern"
                  placeholder="e.g., 3000"
                  min="0"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Max Price (₹) *
                </label>
                <input
                  type="number"
                  name="maxPrice"
                  value={formData.maxPrice}
                  onChange={handleChange}
                  className="input-modern"
                  placeholder="e.g., 8000"
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <button 
                type="submit" 
                disabled={loading || uploading} 
                className="flex-1 btn-modern-primary flex items-center justify-center space-x-2 ripple"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <FaSave />
                    <span>Create Hostel</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/owner/dashboard')}
                className="btn-modern-secondary"
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddHostel;
