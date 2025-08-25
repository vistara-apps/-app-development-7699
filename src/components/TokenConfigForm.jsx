import React, { useState } from 'react';
import Input from './Input';
import Button from './Button';
import { motion } from 'framer-motion';

const TokenConfigForm = ({ onSubmit, initialData = {} }) => {
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    symbol: initialData.symbol || '',
    totalSupply: initialData.totalSupply || '',
    decimals: initialData.decimals || '18',
    mintable: initialData.mintable || false,
    burnable: initialData.burnable || false,
    ...initialData
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Token name is required';
    if (!formData.symbol.trim()) newErrors.symbol = 'Token symbol is required';
    if (!formData.totalSupply || isNaN(formData.totalSupply) || Number(formData.totalSupply) <= 0) {
      newErrors.totalSupply = 'Valid total supply is required';
    }
    if (!formData.decimals || isNaN(formData.decimals) || Number(formData.decimals) < 0) {
      newErrors.decimals = 'Valid decimals value is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="Token Name"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="e.g., EcoToken"
          error={errors.name}
        />

        <Input
          label="Token Symbol"
          value={formData.symbol}
          onChange={(e) => handleChange('symbol', e.target.value.toUpperCase())}
          placeholder="e.g., ECO"
          error={errors.symbol}
        />

        <Input
          label="Total Supply"
          type="number"
          value={formData.totalSupply}
          onChange={(e) => handleChange('totalSupply', e.target.value)}
          placeholder="e.g., 1000000"
          error={errors.totalSupply}
        />

        <Input
          label="Decimals"
          type="number"
          value={formData.decimals}
          onChange={(e) => handleChange('decimals', e.target.value)}
          placeholder="18"
          error={errors.decimals}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-medium text-text-primary">Advanced Features</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="checkbox"
              checked={formData.mintable}
              onChange={(e) => handleChange('mintable', e.target.checked)}
              className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
            />
            <div>
              <div className="font-medium text-text-primary">Mintable</div>
              <div className="text-sm text-text-secondary">Allow creating new tokens after deployment</div>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="checkbox"
              checked={formData.burnable}
              onChange={(e) => handleChange('burnable', e.target.checked)}
              className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
            />
            <div>
              <div className="font-medium text-text-primary">Burnable</div>
              <div className="text-sm text-text-secondary">Allow token holders to burn their tokens</div>
            </div>
          </label>
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" variant="primary">
          Deploy Token
        </Button>
        <Button type="button" variant="secondary">
          Save Configuration
        </Button>
      </div>
    </motion.form>
  );
};

export default TokenConfigForm;