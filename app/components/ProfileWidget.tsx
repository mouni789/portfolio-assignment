'use client';
import { useState } from 'react';

export default function ProfileWidget() {
  const [activeTab, setActiveTab] = useState('About Me');
  
  const tabs = ['About Me', 'Experiences', 'Recommended'];
  
  const content = {
    'About Me': "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.\n\nI was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters - Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...",
    'Experiences': "I have over 8 years of experience in sales and customer relationship management. Started as a junior sales associate and worked my way up to senior sales representative.\n\nKey achievements:\n• Exceeded sales targets by 150% for 3 consecutive years\n• Built and maintained relationships with 200+ enterprise clients\n• Led onboarding training for 15+ new sales team members",
    'Recommended': "I highly recommend focusing on building genuine relationships with clients rather than just pushing for sales. Take time to understand their actual needs and pain points.\n\nSome strategies that work:\n• Listen more than you speak\n• Follow up consistently but not aggressively\n• Always deliver on your promises\n• Be transparent about product limitations"
  };

  return (
    <div className="bg-[#363C43] rounded-3xl p-6 shadow-2xl border border-gray-600">
      {/* Question mark icon */}
      <div className="flex justify-end mb-4">
        <div className="w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center">
          <span className="text-gray-300 text-sm font-bold">?</span>
        </div>
      </div>
      
      {/* Tab Navigation */}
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
      
      {/* Content */}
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
