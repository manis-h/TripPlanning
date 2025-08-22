// frontend/app/components/TripForm.tsx
'use client';

import { useState } from 'react';
import { TripFormData } from '../types/trips';

interface TripFormProps {
  onSubmit: (data: TripFormData) => Promise<void>;
  initialData?: TripFormData;
  isLoading?: boolean;
  submitButtonText?: string;
}

export default function TripForm({
  onSubmit,
  initialData,
  isLoading = false,
  submitButtonText = 'Submit'
}: TripFormProps) {
  const [formData, setFormData] = useState<TripFormData>(
    initialData || { title: '', destination: '', days: 1, budget: 0 }
  );
  const [errors, setErrors] = useState<Partial<Record<keyof TripFormData, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'title' || name === 'destination' ? value : Number(value)
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof TripFormData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof TripFormData, string>> = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.destination.trim()) newErrors.destination = 'Destination is required';
    if (formData.days < 1) newErrors.days = 'Must be at least 1 day';
    if (formData.days > 365) newErrors.days = 'Cannot exceed 365 days';
    if (formData.budget < 0) newErrors.budget = 'Budget cannot be negative';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Failed to submit form:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Trip Title *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="e.g., Summer Vacation"
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-1">
          Destination *
        </label>
        <input
          type="text"
          id="destination"
          name="destination"
          value={formData.destination}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.destination ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="e.g., Paris, France"
        />
        {errors.destination && <p className="mt-1 text-sm text-red-600">{errors.destination}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="days" className="block text-sm font-medium text-gray-700 mb-1">
          Number of Days *
        </label>
        <input
          type="number"
          id="days"
          name="days"
          value={formData.days}
          onChange={handleChange}
          min="1"
          max="365"
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.days ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.days && <p className="mt-1 text-sm text-red-600">{errors.days}</p>}
      </div>

      <div className="mb-6">
        <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">
          Budget (INR) *
        </label>
        <input
          type="number"
          id="budget"
          name="budget"
          value={formData.budget}
          onChange={handleChange}
          min="0"
          step="0.01"
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.budget ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.budget && <p className="mt-1 text-sm text-red-600">{errors.budget}</p>}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? 'Processing...' : submitButtonText}
      </button>
    </form>
  );
}