import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import { Shield, Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const { id } = useParams();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const services = [
    {
      id: '1',
      name: 'CertiK Smart Contract Audit',
      description: 'Comprehensive security audit by leading blockchain security firm',
      price: '$5,000',
      deliveryTime: '2-3 weeks',
      expertise: 'Advanced',
      rating: 5,
      reviews: 127,
      category: 'audit',
      features: [
        'Line-by-line code review',
        'Automated vulnerability scanning',
        'Gas optimization analysis',
        'Detailed security report',
        'Fix verification'
      ]
    },
    {
      id: '2',
      name: 'ConsenSys Diligence Audit',
      description: 'Professional audit services from Ethereum Foundation partners',
      price: '$8,000',
      deliveryTime: '3-4 weeks',
      expertise: 'Enterprise',
      rating: 5,
      reviews: 89,
      category: 'audit',
      features: [
        'Manual code review',
        'Formal verification',
        'Architecture assessment',
        'Risk assessment report',
        'Remediation support'
      ]
    },
    {
      id: '3',
      name: 'Legal Compliance Review',
      description: 'Token issuance compliance check for major jurisdictions',
      price: '$3,000',
      deliveryTime: '1-2 weeks',
      expertise: 'Professional',
      rating: 4,
      reviews: 45,
      category: 'legal',
      features: [
        'Securities law analysis',
        'Regulatory compliance check',
        'Jurisdiction assessment',
        'Legal opinion letter',
        'Ongoing support'
      ]
    },
    {
      id: '4',
      name: 'Tokenomics Design',
      description: 'Professional tokenomics modeling and design services',
      price: '$2,500',
      deliveryTime: '1 week',
      expertise: 'Professional',
      rating: 4,
      reviews: 67,
      category: 'consulting',
      features: [
        'Economic model design',
        'Token utility analysis',
        'Distribution strategy',
        'Vesting schedules',
        'Market analysis'
      ]
    },
    {
      id: '5',
      name: 'Marketing Strategy',
      description: 'Comprehensive ICO marketing and community building',
      price: '$4,000',
      deliveryTime: '2 weeks',
      expertise: 'Professional',
      rating: 4,
      reviews: 92,
      category: 'marketing',
      features: [
        'Go-to-market strategy',
        'Community management',
        'Content creation',
        'Influencer outreach',
        'PR campaign'
      ]
    }
  ];

  const categories = [
    { key: 'all', label: 'All Services' },
    { key: 'audit', label: 'Security Audits' },
    { key: 'legal', label: 'Legal & Compliance' },
    { key: 'consulting', label: 'Consulting' },
    { key: 'marketing', label: 'Marketing' },
  ];

  const filteredServices = services.filter(service => {
    const matchesFilter = filter === 'all' || service.category === filter;
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Services & Audits</h1>
          <p className="text-text-secondary mt-2">
            Connect with vetted service providers for your ICO launch
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setFilter(category.key)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === category.key
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-secondary hover:text-text-primary'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="card text-center py-12">
            <Shield size={48} className="mx-auto mb-4 text-text-secondary opacity-50" />
            <h3 className="text-lg font-medium text-text-primary mb-2">No services found</h3>
            <p className="text-text-secondary">Try adjusting your filters or search terms</p>
          </div>
        )}

        {/* Information Section */}
        <div className="card bg-blue-50 border-blue-200">
          <div className="flex items-start gap-4">
            <Shield className="text-blue-600 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Why Use Vetted Services?</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                All service providers in our marketplace have been carefully vetted for quality, 
                reliability, and expertise. We ensure they meet our high standards for ICO launches 
                and have proven track records in the blockchain industry.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Services;