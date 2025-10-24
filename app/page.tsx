'use client';
import { useState } from 'react';

function ProfileWidget() {
  const [activeTab, setActiveTab] = useState('About Me');
  
  const tabs = ['About Me', 'Experiences', 'Recommended'];
  
  const content = {
    'About Me': "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.\n\nI was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters - Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...",
    'Experiences': "I have over 8 years of experience in sales and customer relationship management. Started as a junior sales associate and worked my way up to senior sales representative.\n\nKey achievements:\n• Exceeded sales targets by 150% for 3 consecutive years\n• Built and maintained relationships with 200+ enterprise clients\n• Led onboarding training for 15+ new sales team members",
    'Recommended': "I highly recommend focusing on building genuine relationships with clients rather than just pushing for sales. Take time to understand their actual needs and pain points.\n\nSome strategies that work:\n• Listen more than you speak\n• Follow up consistently but not aggressively\n• Always deliver on your promises\n• Be transparent about product limitations"
  };

  return (
    <div className="bg-[#363C43] rounded-3xl p-6 shadow-2xl border border-gray-600">
      <div className="flex justify-end mb-4">
        <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center">
          <span className="text-gray-300 text-sm font-bold">?</span>
        </div>
      </div>
      
      <div className="flex bg-[#171717] rounded-2xl p-1 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === tab 
                ? 'bg-[#28292F] text-white shadow-md' 
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      <div className="text-gray-300 text-sm leading-relaxed max-h-32 overflow-y-auto">
        {content[activeTab as keyof typeof content].split('\n').map((paragraph, index) => (
          <p key={index} className="mb-3 last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

function GalleryWidget() {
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
      
      <div className="flex justify-between items-center mb-6">
        <button className="w-10 h-10 bg-[#28292F] rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors shadow-md">
          <span className="text-white text-xl font-bold">←</span>
        </button>
        <button className="w-10 h-10 bg-[#28292F] rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors shadow-md">
          <span className="text-white text-xl font-bold">→</span>
        </button>
      </div>
      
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

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1E1E1E] p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-8 h-screen">
          
          <div className="col-span-8 flex items-center justify-center">
            <div className="text-center">
              <div className="w-64 h-64 bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                <span className="text-gray-400 text-lg">Portfolio Assignment</span>
              </div>
              <p className="text-gray-500 text-sm">
                Interactive widgets on the right! →
              </p>
            </div>
          </div>
          
          <div className="col-span-4 flex flex-col justify-center space-y-6">
            <ProfileWidget />
            <GalleryWidget />
          </div>
        </div>
      </div>
    </div>
  );
}
