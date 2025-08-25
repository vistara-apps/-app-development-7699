import React, { useState } from 'react';
import { ExternalLink, Star, Shield, CheckCircle } from 'lucide-react';
import Button from './Button';
import { usePaymentContext } from '../hooks/usePaymentContext';

const ServiceCard = ({ service, variant = 'default' }) => {
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePurchase = async () => {
    try {
      await createSession(service.price);
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
            <Shield className="text-primary" size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{service.name}</h3>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < service.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-sm text-text-secondary">({service.reviews} reviews)</span>
            </div>
          </div>
        </div>
        
        {paid && (
          <div className="flex items-center gap-1 text-green-600">
            <CheckCircle size={16} />
            <span className="text-sm font-medium">Purchased</span>
          </div>
        )}
      </div>

      <p className="text-text-secondary mb-4">{service.description}</p>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-sm text-text-secondary">Price</span>
          <span className="font-semibold text-text-primary">{service.price}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-text-secondary">Delivery Time</span>
          <span className="font-medium text-text-primary">{service.deliveryTime}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-text-secondary">Expertise</span>
          <span className="font-medium text-text-primary">{service.expertise}</span>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium text-text-primary">Key Features:</h4>
        <ul className="space-y-1">
          {service.features.map((feature, index) => (
            <li key={index} className="text-sm text-text-secondary flex items-center gap-2">
              <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex gap-3 mt-6">
        {paid ? (
          <Button variant="secondary" className="flex-1">
            <ExternalLink size={16} className="mr-2" />
            Access Service
          </Button>
        ) : (
          <Button variant="primary" className="flex-1" onClick={handlePurchase}>
            Purchase Service
          </Button>
        )}
        <Button variant="outline">
          <ExternalLink size={16} className="mr-2" />
          Learn More
        </Button>
      </div>
    </div>
  );
};

export default ServiceCard;