import React from 'react';

const services = [
  {
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
        <path
          d="M12 8C12 6.89543 12.8954 6 14 6H18C19.1046 6 20 6.89543 20 8V14C20 15.1046 19.1046 16 18 16H14C12.8954 16 12 15.1046 12 14V8Z"
          stroke="url(#paint0)"
          strokeWidth="2"
        />
        <path
          d="M28 8C28 6.89543 28.8954 6 30 6H34C35.1046 6 36 6.89543 36 8V14C36 15.1046 35.1046 16 34 16H30C28.8954 16 28 15.1046 28 14V8Z"
          stroke="url(#paint1)"
          strokeWidth="2"
        />
        <path
          d="M6 24H14M14 24V38M14 24L6 32M14 38L6 46"
          stroke="url(#paint2)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42 24L34 24M34 24V38M34 24L42 32M34 38L42 46"
          stroke="url(#paint3)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="34" r="8" stroke="url(#paint4)" strokeWidth="2" />
        <defs>
          <linearGradient
            id="paint0"
            x1="12"
            y1="6"
            x2="20"
            y2="16"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient
            id="paint1"
            x1="28"
            y1="6"
            x2="36"
            y2="16"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient
            id="paint2"
            x1="6"
            y1="24"
            x2="14"
            y2="46"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient
            id="paint3"
            x1="34"
            y1="24"
            x2="42"
            y2="46"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient
            id="paint4"
            x1="16"
            y1="26"
            x2="32"
            y2="42"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Strategic Digital Campaigns',
    description:
      'Data-driven marketing strategies that maximize ROI and reach your target audience effectively.',
  },
  {
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
        <rect
          x="8"
          y="8"
          width="32"
          height="8"
          rx="2"
          stroke="url(#data1)"
          strokeWidth="2"
        />
        <rect
          x="8"
          y="20"
          width="32"
          height="8"
          rx="2"
          stroke="url(#data2)"
          strokeWidth="2"
        />
        <circle cx="14" cy="12" r="2" fill="#ec4899" />
        <circle cx="20" cy="12" r="2" fill="#ec4899" />
        <circle cx="26" cy="12" r="2" fill="#ec4899" />
        <circle cx="14" cy="24" r="2" fill="#8b5cf6" />
        <circle cx="20" cy="24" r="2" fill="#8b5cf6" />
        <path
          d="M32 32L40 40M40 40V34M40 40H34"
          stroke="url(#data3)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 36L24 44"
          stroke="#8b5cf6"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M16 38L16 44"
          stroke="#3b82f6"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M8 40L8 44"
          stroke="#ec4899"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="data1"
            x1="8"
            y1="8"
            x2="40"
            y2="16"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient
            id="data2"
            x1="8"
            y1="20"
            x2="40"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient
            id="data3"
            x1="32"
            y1="32"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Data-Driven Analytics Tools',
    description:
      'Comprehensive analytics and reporting to track performance and optimize campaigns in real-time.',
  },
  {
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
        <rect
          x="6"
          y="8"
          width="20"
          height="28"
          rx="2"
          stroke="url(#content1)"
          strokeWidth="2"
        />
        <path
          d="M10 14H22"
          stroke="#ec4899"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M10 20H22"
          stroke="#ec4899"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M10 26H18"
          stroke="#8b5cf6"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="36" cy="20" r="4" stroke="url(#content2)" strokeWidth="2" />
        <path
          d="M36 28V36"
          stroke="#8b5cf6"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M32 32L36 36L40 32"
          stroke="#8b5cf6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M30 40H42"
          stroke="url(#content3)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="content1"
            x1="6"
            y1="8"
            x2="26"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient
            id="content2"
            x1="32"
            y1="16"
            x2="40"
            y2="24"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient
            id="content3"
            x1="30"
            y1="40"
            x2="42"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Engaging Content Creation',
    description:
      'Creative content that resonates with your audience and drives engagement across all platforms.',
  },
  {
    icon: (
      <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="16" stroke="url(#seo1)" strokeWidth="2" />
        <path
          d="M36 36L44 44"
          stroke="url(#seo2)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M18 28L22 20L26 26L30 18"
          stroke="url(#seo3)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="seo1"
            x1="8"
            y1="8"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient
            id="seo2"
            x1="36"
            y1="36"
            x2="44"
            y2="44"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient
            id="seo3"
            x1="18"
            y1="18"
            x2="30"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Search Engine Optimization',
    description:
      'Improve your website visibility and rank higher on search engines with proven SEO strategies.',
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-coral-500 font-semibold tracking-wide uppercase text-sm mb-2">
            Our Services
          </p>
          <h2 className="section-title">What We Offer</h2>
          <p className="section-subtitle mx-auto">
            Comprehensive digital solutions to help your business thrive in the
            online world
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
