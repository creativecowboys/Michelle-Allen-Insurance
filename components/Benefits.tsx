
import React from 'react';

const items = [
  {
    title: '100+',
    subtitle: 'Years of experience',
    desc: 'Trusted for over 100 years, we have the experience and stability to back you up.',
  },
  {
    title: '$950',
    subtitle: 'Average savings',
    desc: 'You could save over $950¹ a year on car and home insurance when you bundle online.',
  },
  {
    title: '24/7',
    subtitle: 'Customer support',
    desc: 'Access claims and service support anytime from both our website or highly-rated mobile app.',
  },
];

export const Benefits: React.FC = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-gray-800 font-light mb-2">
            Protection you can trust,
          </h2>
          <h3 className="text-3xl md:text-4xl text-gray-800 font-light">
            at a price that <span className="border-b-4 border-[#E31837]">works</span> for you.
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition">
              <div className="text-4xl font-bold text-gray-800 mb-1">{item.title}</div>
              <div className="text-lg font-bold text-gray-800 mb-4">{item.subtitle}</div>
              <p className="text-gray-600 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
