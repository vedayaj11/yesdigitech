import React, { useState } from 'react';

/**
 * Component to display full page screenshots from Figma
 * These show the complete design at different stages
 */
const FullPageScreenshot: React.FC = () => {
  const [selectedScreenshot, setSelectedScreenshot] = useState(0);

  const screenshots = [
    {
      name: 'Main Design (12:18)',
      src: '/assets/images/document_page_1_yes_digitech___homepage___revision_1_screenshot_2025_08_09_at_12_18_00_am_1_fill_0.png',
      size: '2.21 MB',
    },
    {
      name: 'Design (12:21)',
      src: '/assets/images/document_page_1_yes_digitech___homepage___revision_1_screenshot_2025_08_09_at_12_21_36_am_1_fill_0.png',
      size: '0.83 MB',
    },
    {
      name: 'Design (12:30)',
      src: '/assets/images/document_page_1_yes_digitech___homepage___revision_1_screenshot_2025_08_09_at_12_30_25_am_1_fill_0.png',
      size: '1.52 MB',
    },
    {
      name: 'Homepage (12:18)',
      src: '/assets/images/document_page_1_yes_digitech___homepage_screenshot_2025_08_09_at_12_18_00_am_1_fill_0.png',
      size: '1.04 MB',
    },
    {
      name: 'Homepage (12:21)',
      src: '/assets/images/document_page_1_yes_digitech___homepage_screenshot_2025_08_09_at_12_21_36_am_1_fill_0.png',
      size: '0.68 MB',
    },
    {
      name: 'Homepage (12:30)',
      src: '/assets/images/document_page_1_yes_digitech___homepage_screenshot_2025_08_09_at_12_30_25_am_1_fill_0.png',
      size: '1.52 MB',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 overflow-auto p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white text-xl font-bold">
            Figma Design Screenshots
          </h2>
          <button
            onClick={() => window.history.back()}
            className="text-white hover:text-gray-300 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Screenshot Selector */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {screenshots.map((screenshot, index) => (
            <button
              key={index}
              onClick={() => setSelectedScreenshot(index)}
              className={`px-4 py-2 rounded text-sm whitespace-nowrap ${
                selectedScreenshot === index
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {screenshot.name}
            </button>
          ))}
        </div>

        {/* Display Selected Screenshot */}
        <div className="bg-white rounded-lg p-4">
          <img
            src={screenshots[selectedScreenshot].src}
            alt={screenshots[selectedScreenshot].name}
            className="w-full h-auto rounded border border-gray-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src =
                'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect fill="%23f3f4f6" width="800" height="600"/%3E%3Ctext fill="%236b7280" font-family="sans-serif" font-size="20" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImage not found%3C/text%3E%3C/svg%3E';
            }}
          />
          <p className="text-sm text-gray-500 mt-2 text-center">
            {screenshots[selectedScreenshot].name} (
            {screenshots[selectedScreenshot].size})
          </p>
        </div>
      </div>
    </div>
  );
};

export default FullPageScreenshot;
