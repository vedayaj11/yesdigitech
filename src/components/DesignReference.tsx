import React from 'react';

/**
 * Component to display the full Figma design screenshot for reference
 * This helps ensure we're matching the exact design
 */
const DesignReference: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white p-4 rounded-lg shadow-2xl border-2 border-primary-500 max-w-md">
      <h3 className="text-sm font-bold mb-2 text-gray-900">Design Reference</h3>
      <img
        src="/assets/images/document_page_1_yes_digitech___homepage___revision_1_screenshot_2025_08_09_at_12_18_00_am_1_fill_0.png"
        alt="Figma Design Reference"
        className="w-full h-auto rounded border border-gray-300"
      />
      <p className="text-xs text-gray-500 mt-2">
        Full page design (1380x946px)
      </p>
    </div>
  );
};

export default DesignReference;
