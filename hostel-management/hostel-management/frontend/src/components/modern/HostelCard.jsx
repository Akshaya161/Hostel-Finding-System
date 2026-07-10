import { motion } from 'framer-motion';
import { MapPin, Users, Wifi, Car, Coffee } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StarRating from './StarRating';

const HostelCard = ({ hostel, index = 0 }) => {
  const navigate = useNavigate();

  const facilityIcons = {
    'WiFi': <Wifi className="w-4 h-4" />,
    'Parking': <Car className="w-4 h-4" />,
    'Breakfast': <Coffee className="w-4 h-4" />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="glass-card overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-500"
      onClick={() => navigate(`/hostels/${hostel._id}`)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden h-56">
        <img
          src={hostel.images?.[0] || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'}
          alt={hostel.name}
          className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 glass-card px-3 py-1.5">
          <StarRating 
            rating={hostel.rating || 0} 
            totalReviews={hostel.totalReviews || 0}
            size="sm"
            showCount={false}
          />
        </div>

        {/* Status Badge */}
        {hostel.isApproved && (
          <div className="absolute top-4 left-4 badge-success">
            Verified
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
          {hostel.name}
        </h3>

        {/* Location */}
        <div className="flex items-center space-x-2 text-slate-600 mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{hostel.location?.city}, {hostel.location?.state}</span>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {hostel.description || 'Comfortable and affordable hostel with modern amenities'}
        </p>

        {/* Facilities */}
        <div className="flex items-center space-x-3 mb-4">
          {hostel.facilities?.slice(0, 3).map((facility, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-1 text-slate-600 text-xs"
              title={facility}
            >
              {facilityIcons[facility] || <Users className="w-4 h-4" />}
              <span>{facility}</span>
            </div>
          ))}
          {hostel.facilities?.length > 3 && (
            <span className="text-xs text-slate-500">+{hostel.facilities.length - 3} more</span>
          )}
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <div>
            <div className="text-2xl font-bold gradient-text">
              ₹{hostel.priceRange?.min || '2000'}
            </div>
            <div className="text-xs text-slate-500">per month</div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/hostels/${hostel._id}`);
            }}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            View Details
          </motion.button>
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/50 rounded-2xl transition-all duration-500 pointer-events-none" />
    </motion.div>
  );
};

export default HostelCard;
