import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaStar, FaRupeeSign } from 'react-icons/fa';

const HostelCard = ({ hostel }) => {
  const defaultImage = 'https://via.placeholder.com/400x250?text=Hostel+Image';
  const image = hostel.images && hostel.images.length > 0 ? hostel.images[0] : defaultImage;

  return (
    <Link to={`/hostels/${hostel._id}`} className="block">
      <div className="card hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={hostel.name}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.target.src = defaultImage;
            }}
          />
          {hostel.rating > 0 && (
            <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-lg flex items-center space-x-1">
              <FaStar className="text-yellow-500" />
              <span className="font-semibold">{hostel.rating.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">{hostel.name}</h3>
          
          <div className="flex items-center text-gray-600 mb-2">
            <FaMapMarkerAlt className="mr-2 text-primary" />
            <span className="text-sm truncate">
              {hostel.location?.city}, {hostel.location?.state}
            </span>
          </div>

          {hostel.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{hostel.description}</p>
          )}

          {/* Facilities */}
          {hostel.facilities && hostel.facilities.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {hostel.facilities.slice(0, 3).map((facility, index) => (
                <span key={index} className="badge badge-info text-xs">
                  {facility}
                </span>
              ))}
              {hostel.facilities.length > 3 && (
                <span className="badge badge-info text-xs">
                  +{hostel.facilities.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Price */}
          {hostel.priceRange && (
            <div className="flex items-center justify-between mt-4 pt-3 border-t">
              <div className="flex items-center text-primary font-bold">
                <FaRupeeSign />
                <span>{hostel.priceRange.min}</span>
                <span className="mx-1">-</span>
                <FaRupeeSign />
                <span>{hostel.priceRange.max}</span>
              </div>
              <span className="text-sm text-gray-500">per month</span>
            </div>
          )}

          {hostel.totalReviews > 0 && (
            <p className="text-xs text-gray-500 mt-2">
              {hostel.totalReviews} {hostel.totalReviews === 1 ? 'review' : 'reviews'}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default HostelCard;
