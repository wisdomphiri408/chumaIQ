import { BarChart3, TrendingUp, Users, Lightbulb, FileText, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function ChumaIQLanding() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br rounded-lg flex items-center justify-center">
              <Image src={"/chumaIQ logo.png"} alt="ChumaIQ Logo" width={24} height={24} className="ml-2" />
            </div>
            <span className="font-bold text-xl text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              ChumaIQ
            </span>
          </div>
          <div className="hidden md:flex space-x-8" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
            <Link href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-gray-600 hover:text-gray-900 transition-colors">How it Works</Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">About</Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24 bg-gradient-to-br from-white to-orange-light-chumaiq">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Your business speaks.{" "}
            <span className="text-orange-chumaiq">ChumaIQ</span> helps you listen.
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
            Simple analytics for real growth. No guesswork. Just clarity.
          </p>
          <button className="bg-orange-chumaiq hover:bg-tomato-chumaiq text-white px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium cursor-pointer" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Start Tracking My Sales
          </button>
          
          {/* Analytics Visual */}
          <div className="mt-16 flex justify-center">
            <div className="w-full max-w-2xl">
              <Image
                src="/analytics-visual.png"
                alt="ChumaIQ Analytics Visual"
                width={800}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Mission Section */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              Guessing is expensive. Data shows the truth.
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl mb-6 text-red-600" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                This is how most sellers fail in business:
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-700" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                    No tracking of which products sell best
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-700" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                    Making decisions based on feelings, not facts
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-700" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                    Missing opportunities to grow and market better
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-700" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                    Poor inventory management
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl mb-6 text-orange-chumaiq" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                ChumaIQ Changes Everything
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                ChumaIQ makes it easier for small businesses and informal sellers to track their sales, 
                understand their business performance, and grow with confidence — all from their phone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-6 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              How It Works
            </h2>
            <p className="text-xl text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              Three simple steps to transform your business
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-chumaiq to-tomato-chumaiq rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-4" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                🧾 Record your sales
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Just a few clicks each day
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-tomato-chumaiq to-salmon-chumaiq rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-4" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                📊 See simple trends
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Clear visuals with smart insights
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-salmon-chumaiq to-orange-chumaiq rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-4" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                🚀 Grow with confidence
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Discover what works best
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="px-6 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              Key Features Preview
            </h2>
            <p className="text-lg text-gray-600 mb-8" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              Get a taste of what ChumaIQ can do for your business
            </p>
            <Link 
              href="/features" 
              className="inline-block bg-orange-chumaiq hover:bg-tomato-chumaiq text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300"
              style={{ fontFamily: 'Poppins, Arial, sans-serif' }}
            >
              View All Features →
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg border border-gray-200 border-l-4 border-l-orange-chumaiq shadow-sm">
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <BarChart3 className="w-6 h-6 text-orange-chumaiq" />
                  <h3 className="text-lg font-semibold" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>Sales Dashboard</h3>
                </div>
                <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                  See your top products & profits
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 border-l-4 border-l-tomato-chumaiq shadow-sm">
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Users className="w-6 h-6 text-tomato-chumaiq" />
                  <h3 className="text-lg font-semibold" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>Customer Trends</h3>
                </div>
                <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                  Track who buys and when
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 border-l-4 border-l-salmon-chumaiq shadow-sm">
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Lightbulb className="w-6 h-6 text-salmon-chumaiq" />
                  <h3 className="text-lg font-semibold" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>Tips & Alerts</h3>
                </div>
                <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                  Smart suggestions based on your data
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 border-l-4 border-l-orange-chumaiq shadow-sm">
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <MessageCircle className="w-6 h-6 text-orange-chumaiq" />
                  <h3 className="text-lg font-semibold" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>Future Chatbot</h3>
                </div>
                <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                  Ask questions like "what sells best?"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16 bg-gradient-to-r from-orange-chumaiq to-tomato-chumaiq">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-white" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Free to try. No technical skills needed.
          </h2>
          <p className="text-xl text-orange-100 mb-8" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
            Join hundreds of Malawian businesses already growing with ChumaIQ
          </p>
          <button className="bg-white text-orange-chumaiq hover:bg-gray-100 px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium cursor-pointer" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Get Started Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="px-6 py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-6 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-br rounded-lg flex items-center justify-center">
              <Image src={"/chumaIQ logo.png"} alt="ChumaIQ Logo" width={24} height={24} className="ml-2" />
            </div>
              <span className="font-bold text-xl" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                ChumaIQ
              </span>
            </div>
            
            <div className="flex space-x-8" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              <Link href="/about" className="text-gray-300 hover:text-white transition-colors">About</Link>
              <Link href="/features" className="text-gray-300 hover:text-white transition-colors">Features</Link>
              <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm" style={{ fontFamily: 'Roboto, Verdana, sans-serif' }}>
              © 2025 ChumaIQ. Empowering Malawian businesses with data-driven insights.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}