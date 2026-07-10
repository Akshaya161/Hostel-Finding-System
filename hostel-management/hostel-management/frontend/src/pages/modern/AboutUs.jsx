import { motion } from 'framer-motion';
import { Shield, Star, Clock, HeadphonesIcon, TrendingUp, Users, Award, Heart, Target, Zap } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">
              About HostelHub
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Your trusted platform for finding comfortable and affordable hostel accommodations. 
              We connect students with verified hostels across India, making hostel hunting simple and stress-free.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose HostelHub Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50/50 to-purple-50/50">
        <div className="container mx-auto px-4">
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
              We're not just another booking platform. Here's what makes us special.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Verified Hostels"
              description="Every hostel on our platform is personally verified by our team. We ensure quality, safety, and authenticity before listing."
              delay={0}
            />
            <FeatureCard
              icon={<Star className="w-8 h-8" />}
              title="Best Prices Guaranteed"
              description="We work directly with hostel owners to bring you the most competitive prices. No hidden fees, no surprises."
              delay={0.1}
            />
            <FeatureCard
              icon={<Clock className="w-8 h-8" />}
              title="Instant Booking"
              description="Book your hostel in seconds with our streamlined process. Get instant confirmation and start planning your stay."
              delay={0.2}
            />
            <FeatureCard
              icon={<HeadphonesIcon className="w-8 h-8" />}
              title="24/7 Support"
              description="Our dedicated support team is always available to help you with any questions or concerns, day or night."
              delay={0.3}
            />
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="Trusted Community"
              description="Join thousands of happy students and travelers who have found their perfect hostel through our platform."
              delay={0.4}
            />
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Easy Management"
              description="Hostel owners get powerful tools to manage bookings, rooms, and guests efficiently from one dashboard."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold gradient-text mb-6">Our Mission</h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                At HostelHub, we believe that finding the right accommodation shouldn't be stressful. 
                Our mission is to simplify the hostel search process and connect students with safe, 
                comfortable, and affordable living spaces.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed">
                We're committed to building a transparent platform where students can make informed 
                decisions and hostel owners can reach their ideal tenants efficiently.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              <StatCard icon={<Award />} number="500+" label="Verified Hostels" />
              <StatCard icon={<Users />} number="10K+" label="Happy Students" />
              <StatCard icon={<Target />} number="50+" label="Cities Covered" />
              <StatCard icon={<Heart />} number="4.8/5" label="Average Rating" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50/50 to-purple-50/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              Our Core Values
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              These principles guide everything we do at HostelHub
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard
              icon={<Shield className="w-6 h-6" />}
              title="Trust"
              description="Building trust through transparency and verified listings"
              delay={0}
            />
            <ValueCard
              icon={<Heart className="w-6 h-6" />}
              title="Care"
              description="Caring about every student's accommodation needs"
              delay={0.1}
            />
            <ValueCard
              icon={<Zap className="w-6 h-6" />}
              title="Innovation"
              description="Constantly improving our platform with new features"
              delay={0.2}
            />
            <ValueCard
              icon={<Award className="w-6 h-6" />}
              title="Excellence"
              description="Striving for excellence in service and quality"
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              How It Works
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Finding your perfect hostel is easy with HostelHub
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard
              number="1"
              title="Search"
              description="Browse through hundreds of verified hostels in your preferred city and price range"
              delay={0}
            />
            <StepCard
              number="2"
              title="Compare"
              description="Compare facilities, prices, and reviews to find the perfect match for your needs"
              delay={0.1}
            />
            <StepCard
              number="3"
              title="Book"
              description="Book instantly with our secure platform and get confirmation within minutes"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 animated-gradient opacity-10" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
                Ready to Find Your Perfect Hostel?
              </h2>
              <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of students who have found their ideal accommodation through HostelHub
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/hostels"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-modern-primary inline-block"
                >
                  Browse Hostels
                </motion.a>
                <motion.a
                  href="/register"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-modern-secondary inline-block"
                >
                  List Your Hostel
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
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
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </motion.div>
);

const StatCard = ({ icon, number, label }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="glass-card p-6 text-center"
  >
    <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white">
      {icon}
    </div>
    <div className="text-3xl font-bold gradient-text mb-2">{number}</div>
    <div className="text-slate-600 text-sm">{label}</div>
  </motion.div>
);

const ValueCard = ({ icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    whileHover={{ y: -5 }}
    className="glass-card p-6 text-center"
  >
    <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-600 text-sm">{description}</p>
  </motion.div>
);

const StepCard = ({ number, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="glass-card p-8 text-center relative"
  >
    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
      {number}
    </div>
    <h3 className="text-2xl font-bold text-slate-800 mb-4 mt-4">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </motion.div>
);

export default AboutUs;
