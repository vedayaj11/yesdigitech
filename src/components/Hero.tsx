import React from 'react';

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-coral-500 font-semibold tracking-wide uppercase text-sm">
                Digital Marketing Agency
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Boost Your Business With{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral-500 to-coral-600">
                  Digital Marketing
                </span>
              </h1>
              <p className="text-gray-600 text-lg max-w-lg">
                We help businesses grow through strategic digital marketing,
                innovative web solutions, and data-driven campaigns that deliver
                results.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">
                Get Started
              </a>
              <a href="#services" className="btn-outline">
                Our Services
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-12 pt-8">
              <div>
                <p className="text-4xl font-bold text-gray-900">500+</p>
                <p className="text-gray-600">Happy Clients</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-gray-900">10+</p>
                <p className="text-gray-600">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-gray-900">100+</p>
                <p className="text-gray-600">Projects Done</p>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image with Badges */}
          <div className="relative">
            {/* Gradient Circle Background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-[500px] h-[500px] rounded-full"
                style={{
                  background:
                    'linear-gradient(135deg, #f8b4d9 0%, #c4b5fd 30%, #93c5fd 60%, #6366f1 100%)',
                  filter: 'blur(0px)',
                }}
              />
            </div>

            {/* Main Image */}
            <div className="relative z-10">
              <img
                src="/assets/images/document_page_1_yes_digitech___homepage___revision_1_screenshot_2025_08_09_at_12_21_36_am_1_fill_0.png"
                alt="Professional woman making OK sign"
                className="w-full max-w-lg mx-auto"
              />
            </div>

            {/* Floating Badges */}
            <div
              className="absolute top-16 left-0 badge animate-bounce"
              style={{ animationDuration: '3s' }}
            >
              <span className="text-coral-500">⭐</span>
              <span className="text-gray-800 font-semibold">
                Satisfactory Result
              </span>
            </div>

            <div
              className="absolute top-1/2 right-0 badge animate-bounce"
              style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}
            >
              <span className="text-primary-500">⚡</span>
              <span className="text-gray-800 font-semibold">
                Fast & Responsive
              </span>
            </div>

            {/* Engagement Card */}
            <div className="absolute bottom-8 left-4 bg-white rounded-2xl p-4 shadow-xl max-w-xs">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#f3f4f6"
                      strokeWidth="4"
                      fill="none"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="#f97316"
                      strokeWidth="4"
                      fill="none"
                      strokeDasharray="176"
                      strokeDashoffset="35"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-coral-500 font-bold">
                    80%
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">
                    Engagement Strategies
                  </h4>
                  <p className="text-sm text-gray-600">
                    80% of our customers order again because we really provide
                    insight
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
