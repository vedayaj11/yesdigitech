import React from 'react';

const testimonials = [
  {
    quote: "We work systematically to integrated corporate responsibility in our core business and make our expertise available for the benefit",
    name: "Sylvia",
    role: "CEO, Franklin Agency",
    avatar: "👩‍💼",
  },
  {
    quote: "The team at YesDigitech delivered exceptional results. Our online presence has grown significantly since we started working together.",
    name: "Donna",
    role: "Finance Head",
    avatar: "👨‍💼",
  },
  {
    quote: "Professional, creative, and results-driven. They truly understand digital marketing and how to make businesses succeed online.",
    name: "Irene",
    role: "Marketing Director",
    avatar: "👩‍💼",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-coral-500 font-semibold tracking-wide uppercase text-sm mb-2">
            Testimonials
          </p>
          <h2 className="section-title">
            What Our Clients Say
          </h2>
        </div>

        {/* Quote */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed italic">
            " We work systematically to integrated corporate responsibility in our core business and make our expertise available for the benefit "
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-coral-400 to-coral-600 mx-auto mt-8 mb-8 rounded-full" />
        </div>

        {/* Testimonial Cards */}
        <div className="flex flex-wrap justify-center gap-12">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="flex items-center gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden">
                {index === 1 ? (
                  <img 
                    src="/assets/images/document_page_1_yes_digitech___homepage___revision_1_item_image_1_fill_0.png" 
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-3xl">{testimonial.avatar}</span>
                )}
              </div>
              <div>
                <h4 className="font-bold text-primary-500 text-lg">
                  {testimonial.name}
                </h4>
                <p className="text-gray-500">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

