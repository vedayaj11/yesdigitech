import React from 'react';

/**
 * Component that displays the exact Figma design layout
 * This helps ensure pixel-perfect replication
 */
const DesignLayout: React.FC = () => {
  return (
    <div className="w-full">
      {/* Full Page Design - Main Reference */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Full Page Design Reference
        </h2>
        <img
          src="/assets/images/document_page_1_yes_digitech___homepage___revision_1_screenshot_2025_08_09_at_12_18_00_am_1_fill_0.png"
          alt="Full Page Design - YesDigitech Homepage"
          className="w-full h-auto border-2 border-gray-300 rounded-lg shadow-2xl"
          style={{ maxWidth: '1380px', margin: '0 auto' }}
        />
      </div>

      {/* Additional Design Views */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <h3 className="text-lg font-semibold mb-2">Design View 12:21</h3>
          <img
            src="/assets/images/document_page_1_yes_digitech___homepage___revision_1_screenshot_2025_08_09_at_12_21_36_am_1_fill_0.png"
            alt="Design View 12:21"
            className="w-full h-auto rounded border border-gray-300"
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">Design View 12:30</h3>
          <img
            src="/assets/images/document_page_1_yes_digitech___homepage___revision_1_screenshot_2025_08_09_at_12_30_25_am_1_fill_0.png"
            alt="Design View 12:30"
            className="w-full h-auto rounded border border-gray-300"
          />
        </div>
      </div>
    </div>
  );
};

export default DesignLayout;
