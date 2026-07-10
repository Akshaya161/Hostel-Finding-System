import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, Shield, Clock, HeadphonesIcon, TrendingUp, Users } from 'lucide-react';
import HeroSection from '../../components/modern/HeroSection';
import HostelCard from '../../components/modern/HostelCard';
import { useState, useEffect } from 'react';
import hostelService from '../../services/hostelService';
import { HostelCardSkeleton } from '../../components/modern/LoadingSkeleton';

const Home = () => {
  const [featuredHostels, setFeaturedHostels] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeaturedHostels();
  }, []);

  const fetchFeaturedHostels = async () => {
    try {
      const response = await hostelService.getAllHostels({ limit: 6 });
      setFeaturedHostels(response.data || []);
    } catch (error) {
      console.error('Error fetching hostels:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-20 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Why Choose HostelHub?
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Experience the best hostel booking platform with premium features
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <FeatureCard
            icon={<Shield className="w-8 h-8" />}
            title="Verified Hostels"
            description="All hostels are verified and approved by our admin team"
            delay={0}
          />
          <FeatureCard
            icon={<Star className="w-8 h-8" />}
            title="Best Prices"
            description="Get the best deals and competitive prices for your stay"
            delay={0.1}
          />
          <FeatureCard
            icon={<Clock className="w-8 h-8" />}
            title="Instant Booking"
            description="Book your hostel instantly with our fast booking system"
            delay={0.2}
          />
          <FeatureCard
            icon={<HeadphonesIcon className="w-8 h-8" />}
            title="24/7 Support"
            description="Round the clock customer support for all your queries"
            delay={0.3}
          />
          <FeatureCard
            icon={<Users className="w-8 h-8" />}
            title="Community"
            description="Join thousands of happy travelers and hostel owners"
            delay={0.4}
          />
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="Easy Management"
            description="Powerful dashboard for owners to manage their hostels"
            delay={0.5}
          />
        </div>
      </section>

      {/* Featured Hostels */}
      <section className="py-20 bg-gradient-to-br from-blue-50/50 to-purple-50/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              Featured Hostels
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Discover our handpicked selection of top-rated hostels
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <HostelCardSkeleton key={i} />
              ))}
            </div>
          ) : featuredHostels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {featuredHostels.map((hostel, index) => (
                <HostelCard key={hostel._id} hostel={hostel} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-600 text-lg">No hostels available yet</p>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/hostels')}
              className="btn-modern-primary"
            >
              View All Hostels
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 animated-gradient opacity-10" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Ready to List Your Hostel?
            </h2>
            <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
              Join hundreds of hostel owners and start earning today. It's free to list!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/register')}
                className="btn-modern-primary"
              >
                Get Started
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/hostels')}
                className="btn-modern-secondary"
              >
                Browse Hostels
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    whileHover={{ y: -8 }}
    className="glass-card p-8 text-center group cursor-pointer"
  >
    <motion.div
      whileHover={{ scale: 1.1, rotate: 5 }}
      className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:shadow-2xl transition-shadow"
    >
      {icon}
    </motion.div>
    <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
    <p className="text-slate-600">{description}</p>
  </motion.div>
);

export default Home;
