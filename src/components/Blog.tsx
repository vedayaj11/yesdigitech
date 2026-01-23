import React from 'react';

const blogPosts = [
  {
    category: 'DIGITAL MARKETING',
    date: 'Jun 11, 2025',
    author: 'Admin',
    title: 'Questions To Ask Before Hiring A Digital Marketing Agency',
    image:
      '/assets/images/document_page_1_yes_digitech___homepage___revision_1_screenshot_2025_08_09_at_12_18_00_am_1_fill_0.png',
  },
  {
    category: 'BRANDING',
    date: 'Jun 11, 2025',
    author: 'Admin',
    title:
      'Case Study: How A Digital Marketing Agency Transformed A Local Business',
    image:
      '/assets/images/document_page_1_yes_digitech___homepage___revision_1_frame_5_10438_1_fill_0.png',
  },
  {
    category: 'OPTIMIZATION',
    date: 'Jun 11, 2025',
    author: 'Admin',
    title: 'The Cost Of Hiring A Digital Marketing Agency: Is It Worth It?',
    image:
      '/assets/images/document_page_1_screenshot___image_2__2__png_rectangle_fill_0.png',
  },
];

const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-coral-500 font-semibold tracking-wide uppercase text-sm mb-2">
            Latest News
          </p>
          <h2 className="section-title">From Our Blog</h2>
          <p className="section-subtitle mx-auto">
            Stay updated with the latest insights, trends, and tips in digital
            marketing
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-sm mb-4">
                  <span className="text-coral-500 font-semibold">
                    / {post.category} /
                  </span>
                  <span className="text-gray-500">{post.date}</span>
                  <span className="text-gray-500">By {post.author}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-4 group-hover:text-coral-500 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Read More Link */}
                <a
                  href="#blog"
                  className="inline-flex items-center gap-2 text-gray-900 font-semibold hover:text-coral-500 transition-colors"
                >
                  READ MORE
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
