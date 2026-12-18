
import React from 'react';
import { UNIFORMS_INSTAGRAM_URL } from '../../constants';

const UniformsEnquiry = () => {
  return (
    <div className="bg-uniform-light py-20">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl font-bold text-uniform-navy mb-4">Ask About Uniforms</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          Message us on Instagram with your child's school and the items you need. We'll reply with availability and prices.
        </p>
        <a
          href={UNIFORMS_INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-uniform-navy text-white font-bold text-lg py-4 px-8 rounded-md hover:bg-blue-800 transition-colors"
        >
          Message on Instagram
        </a>
      </div>
    </div>
  );
};

export default UniformsEnquiry;
