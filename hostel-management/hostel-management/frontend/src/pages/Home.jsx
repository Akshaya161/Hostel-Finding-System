import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaRupeeSign } from 'react-icons/fa';
import HostelCard from '../components/HostelCard';
import hostelService from '../services/hostelService';

const Home = () => {
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchCity, setSearchCity] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeaturedHostels();
  }, []);

  const fetchFeaturedHostels = async () => {
    try {
      const response = await hostelService.getAllHostels({ limit: 6 });
      setHostels(response.data || []);
    } catch (error) {
      console.error('Error fetching hostels:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchCity.trim()) {
      navigate(`/hostels?city=${searchCity}`);
    } else {
      navigate('/hostels');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Find Your Perfect Hostel
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Discover comfortable, affordable, and safe hostels near you
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="bg-white rounded-lg shadow-lg p-2 flex">
              <div className="flex-1 flex items-center px-4">
                <FaMapMarkerAlt className="text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Enter city name..."
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="w-full outline-none text-gray-800"
                />
              </div>
              <button type="submit" className="btn-primary flex items-center space-x-2">
                <FaSearch />
                <span>Search</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaSearch className="text-primary text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Easy Search</h3>
              <p className="text-gray-600">Find hostels by location, price, and facilities</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaRupeeSign className="text-secondary text-2xl" />
              </div>
              <h3 className="text-xl font-bold mb-2">Best Prices</h3>
              <p className="text-gray-600">Affordable rates with transparent pricing</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Verified Hostels</h3>
              <p className="text-gray-600">All hostels are verified and approved</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Hostels */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Featured Hostels</h2>
            <p className="text-gray-600">Explore our top-rated hostels</p>
          </div>

          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : hostels.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hostels.map((hostel) => (
                  <HostelCard key={hostel._id} hostel={hostel} />
                ))}
              </div>
              <div className="text-center mt-12">
                <Link to="/hostels" className="btn-primary inline-block">
                  View All Hostels
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-600">
              <p>No hostels available at the moment</p>
            </div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Own a Hostel?</h2>
          <p className="text-xl mb-8 text-blue-100">
            List your hostel and reach thousands of students
          </p>
          <Link to="/register" className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block">
            Register as Owner
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
