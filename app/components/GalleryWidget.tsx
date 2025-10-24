'use client';
import { useState } from 'react';

export default function GalleryWidget() {
  const [images, setImages] = useState([
    { id: 1, src: 'https://picsum.photos/200/200?random=1' },
    { id: 2, src: 'https://picsum.photos/200/200?random=2' },
    { id: 3, src: 'https://picsum.photos/200/200?random=3' }
  ]);

  const addImage = () => {
    const newImage = {
      id: images.length + 1,
      src: `https://picsum.photos/200/200?random=${images.length + 1}`
    };
    setImages([...images, newImage]);
  };

  return (
    <div className="bg-[#363C43] rounded-3xl p-6 shadow-2xl border border-gray-600">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center">
          <span className="text-gray-300 text-sm font-bold">?</span>
        </div>
        <h3 className="text-white text-lg font-semibold">Gallery</h3>
        <button 
          onClick={addImage}
          className="flex items-center space-x-2 bg-[#28292F] hover:bg-gray-600 px-4 py-2 rounded-full text-white text-sm font-medium transition-colors shadow-lg hover:shadow-xl"
        >
          <span className="text-lg font-bold">+</span>
          <span>ADD IMAGE</span>
        </button>
      </div>
      
      {/* Navigation arrows */}
      <div className="flex justify-between items-center mb-6">
        <button className="w-10 h-10 bg-[#28292F] rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors shadow-md">
          <span className="text-white text-xl font-bold">←</span>
        </button>
        <button className="w-10 h-10 bg-[#28292F] rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors shadow-md">
          <span className="text-white text-xl font-bold">→</span>
        </button>
      </div>
      
      {/* Image Grid */}
      <div className="grid grid-cols-3 gap-3">
        {images.slice(0, 3).map((image) => (
          <div key={image.id} className="aspect-square bg-[#4A5568] rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
            <img 
              src={image.src} 
              alt={`Gallery image ${image.id}`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
