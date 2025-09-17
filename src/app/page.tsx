import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <Image
                src="/image.png"
                alt="CASD Logo"
                width={120}
                height={40}
                priority
                className="h-10 w-auto"
              />
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#services" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 relative group">
                  Services
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#about" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 relative group">
                  About
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#contact" className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-3 rounded-full text-sm font-semibold hover:from-blue-600 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-slate-50 to-blue-100 py-24 lg:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-100 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50 to-transparent"></div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200/40 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-blue-300/30 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-blue-400/20 rounded-full blur-xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 right-1/3 w-12 h-12 bg-blue-500/25 rounded-full blur-lg animate-pulse delay-500"></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-32 left-1/3 w-8 h-8 border-2 border-blue-300/50 rotate-45 animate-spin" style={{animationDuration: '20s'}}></div>
        <div className="absolute bottom-32 right-1/4 w-6 h-6 bg-blue-400/40 rotate-12 animate-bounce"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 mb-8 shadow-lg border border-blue-200">
                🚀 Transforming Businesses Since 2024
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-8 tracking-tight leading-none">
              <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-blue-700 bg-clip-text text-transparent">
                Digital Solutions
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
                That Scale
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed font-medium">
              From concept to deployment, we craft cutting-edge technology solutions that transform your business vision into reality. Experience innovation that drives results.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <button className="group bg-gradient-to-r from-blue-500 to-blue-700 text-white px-12 py-6 rounded-full text-lg font-bold hover:from-blue-600 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl relative overflow-hidden">
                <span className="relative z-10">Start Your Project</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              </button>
              <button className="group border-2 border-blue-600 text-blue-600 px-12 py-6 rounded-full text-lg font-bold hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl relative overflow-hidden">
                <span className="relative z-10">View Our Work</span>
                <div className="absolute inset-0 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent mb-2">500+</div>
                <div className="text-gray-600 font-medium">Projects Delivered</div>
              </div>
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">99%</div>
                <div className="text-gray-600 font-medium">Client Satisfaction</div>
              </div>
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">24/7</div>
                <div className="text-gray-600 font-medium">Support Available</div>
              </div>
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent mb-2">50+</div>
                <div className="text-gray-600 font-medium">Expert Developers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-50 to-blue-100 text-blue-800 mb-6 border border-blue-200">
              🎯 Our Core Services
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
                Our Expertise
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
              Comprehensive technology solutions tailored to your business needs, delivered with precision and excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Website Development */}
            <div className="group bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 border border-blue-200 hover:border-blue-300 relative overflow-hidden transform hover:-translate-y-3 hover:rotate-1">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-200/60 to-blue-300/40 rounded-full blur-2xl transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-800 transition-colors">Website Development</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">Professional corporate websites and landing pages that convert visitors into customers with stunning design and performance.</p>
                <ul className="text-sm text-gray-500 space-y-3">
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Corporate landing pages
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Responsive design
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    SEO optimization
                  </li>
                </ul>
              </div>
            </div>

            {/* Fullstack Systems */}
            <div className="group bg-gradient-to-br from-blue-100 to-blue-200 p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 border border-blue-300 hover:border-blue-400 relative overflow-hidden transform hover:-translate-y-3 hover:-rotate-1">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-300/60 to-blue-400/40 rounded-full blur-2xl transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-800 transition-colors">Fullstack Systems</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">End-to-end product development with comprehensive maintenance and support for scalable business solutions.</p>
                <ul className="text-sm text-gray-500 space-y-3">
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Complete product development
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Database architecture
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Ongoing maintenance
                  </li>
                </ul>
              </div>
            </div>

            {/* Mobile Apps */}
            <div className="group bg-gradient-to-br from-slate-50 to-blue-100 p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 border border-blue-200 hover:border-blue-300 relative overflow-hidden transform hover:-translate-y-3 hover:rotate-1">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-200/60 to-slate-200/40 rounded-full blur-2xl transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-800 transition-colors">Mobile Apps</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">Native and cross-platform mobile applications from concept to store deployment with user-centric design.</p>
                <ul className="text-sm text-gray-500 space-y-3">
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    iOS & Android apps
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Cross-platform development
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    App store deployment
                  </li>
                </ul>
              </div>
            </div>

            {/* AI Solutions */}
            <div className="group bg-gradient-to-br from-blue-100 to-slate-100 p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 border border-blue-200 hover:border-blue-300 relative overflow-hidden transform hover:-translate-y-3 hover:-rotate-1">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-200/60 to-slate-200/40 rounded-full blur-2xl transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-700 to-blue-900 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-800 transition-colors">AI Solutions</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">Cutting-edge artificial intelligence products including machine learning and RAG systems that drive innovation.</p>
                <ul className="text-sm text-gray-500 space-y-3">
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-700 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Machine learning models
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-700 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Deep learning solutions
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-700 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    RAG implementations
                  </li>
                </ul>
              </div>
            </div>

            {/* AR Solutions */}
            <div className="group bg-gradient-to-br from-slate-50 to-blue-50 p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 border border-blue-100 hover:border-blue-200 relative overflow-hidden transform hover:-translate-y-3 hover:rotate-1">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-100/60 to-slate-100/40 rounded-full blur-2xl transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-800 transition-colors">Augmented Reality</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">Immersive AR experiences that blend digital content with the real world for engaging user interactions.</p>
                <ul className="text-sm text-gray-500 space-y-3">
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    AR mobile applications
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Interactive experiences
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Industrial AR solutions
                  </li>
                </ul>
              </div>
            </div>

            {/* Training */}
            <div className="group bg-gradient-to-br from-blue-50 to-slate-100 p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 border border-blue-200 hover:border-blue-300 relative overflow-hidden transform hover:-translate-y-3 hover:-rotate-1">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-200/60 to-slate-200/40 rounded-full blur-2xl transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-800 transition-colors">Training Modules</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">Comprehensive training programs and educational modules for seamless technology adoption and team empowerment.</p>
                <ul className="text-sm text-gray-500 space-y-3">
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Custom training modules
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    Technical documentation
                  </li>
                  <li className="flex items-center group-hover:text-blue-600 transition-colors">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                    User onboarding
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-300/5 to-transparent"></div>
        </div>
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-blue-600/20 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-500/20 to-transparent"></div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-20 w-16 h-16 border border-blue-400/30 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-12 h-12 bg-blue-400/20 rounded-full blur-sm animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-10 w-8 h-8 border-2 border-blue-300/40 rotate-45 animate-spin" style={{animationDuration: '15s'}}></div>
        
        <div className="relative max-w-6xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold bg-blue-500/20 text-blue-100 backdrop-blur-sm border border-blue-400/30">
              ⚡ Ready to Transform?
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight leading-tight">
            <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Ready to Transform
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">
              Your Business?
            </span>
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
            Let&apos;s discuss how our expertise can accelerate your digital transformation journey and drive unprecedented growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group bg-gradient-to-r from-blue-400 to-blue-600 text-white px-12 py-6 rounded-full text-lg font-bold hover:from-blue-500 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl relative overflow-hidden">
              <span className="relative z-10">Get Started Today</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-300 to-blue-500 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
            </button>
            <button className="group border-2 border-blue-300 text-blue-100 px-12 py-6 rounded-full text-lg font-bold hover:bg-blue-300 hover:text-blue-900 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm relative overflow-hidden">
              <span className="relative z-10">Schedule a Call</span>
              <div className="absolute inset-0 bg-blue-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 border-t border-blue-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center mb-6">
                <Image
                  src="/image.png"
                  alt="CASD Logo"
                  width={120}
                  height={40}
                  className="h-8 w-auto filter brightness-0 invert"
                />
              </div>
              <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
                Delivering innovative technology solutions that drive business growth and digital transformation. Your success is our mission.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 bg-blue-800/50 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 hover:scale-110 border border-blue-700/50">
                  <span className="text-sm font-bold">Li</span>
                </a>
                <a href="#" className="w-12 h-12 bg-blue-800/50 rounded-full flex items-center justify-center hover:bg-blue-500 transition-all duration-300 hover:scale-110 border border-blue-700/50">
                  <span className="text-sm font-bold">Tw</span>
                </a>
                <a href="#" className="w-12 h-12 bg-blue-800/50 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all duration-300 hover:scale-110 border border-blue-700/50">
                  <span className="text-sm font-bold">Gh</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg text-blue-300">Services</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-blue-300 transition-colors duration-300">Website Development</a></li>
                <li><a href="#" className="hover:text-blue-300 transition-colors duration-300">Fullstack Systems</a></li>
                <li><a href="#" className="hover:text-blue-300 transition-colors duration-300">Mobile Apps</a></li>
                <li><a href="#" className="hover:text-blue-300 transition-colors duration-300">AI Solutions</a></li>
                <li><a href="#" className="hover:text-blue-300 transition-colors duration-300">AR Development</a></li>
                <li><a href="#" className="hover:text-blue-300 transition-colors duration-300">Training</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-lg text-blue-300">Contact</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="mailto:hello@casd.com" className="hover:text-blue-300 transition-colors duration-300">hello@casd.com</a></li>
                <li><a href="tel:+15551234567" className="hover:text-blue-300 transition-colors duration-300">+1 (555) 123-4567</a></li>
                <li><a href="#" className="hover:text-blue-300 transition-colors duration-300">Schedule Consultation</a></li>
                <li><a href="#" className="hover:text-blue-300 transition-colors duration-300">Support Center</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-800/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; 2024 CASD. All rights reserved. Crafted with passion and precision.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 text-sm hover:text-blue-300 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-gray-400 text-sm hover:text-blue-300 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-gray-400 text-sm hover:text-blue-300 transition-colors duration-300">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
