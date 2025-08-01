import { BarChart3, Target, Users, Lightbulb, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br rounded-lg flex items-center justify-center">
              <Image src={"/chumaIQ logo.png"} alt="ChumaIQ Logo" width={24} height={24} className="ml-2" />
            </div>
            <Link href="/" className="font-bold text-xl text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              ChumaIQ
            </Link>
          </div>
          <div className="hidden md:flex space-x-8" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">Home</Link>
            <Link href="/features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</Link>
            <Link href="/about" className="text-orange-chumaiq font-medium">About</Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24 bg-gradient-to-br from-white to-orange-light-chumaiq">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Who Built <span className="text-orange-chumaiq">ChumaIQ</span>
          </h1>
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg mb-8">
            <p className="text-xl md:text-2xl text-gray-800 mb-6 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              Started with a simple truth I discovered…
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-orange-chumaiq mb-6" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              Everything is data.
            </h2>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              The most successful people in every field—whether it's business, sports, or music—use data to guide their decisions and fuel their success.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Story Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                Hi,
                <span className="block md:hidden" />
                <span className="hidden md:inline"> </span>
                my name is{" "}
                <span className="text-orange-chumaiq">Wisdom Phiri</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                I'm a Malawian entrepreneur and the founder of ChumaIQ.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                A lot of people run their businesses without understanding the numbers behind them—and then wonder why they're not growing. But data is like the bridge between where you are and where you want to be.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                And just like you'd call a builder to construct your dream house, ChumaIQ builds the data bridge that gets your business moving in the right direction.
              </p>
            </div>
            
            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-orange-light-chumaiq to-white rounded-2xl p-8 shadow-lg">
                {/* Placeholder for Wisdom's Image */}
                <Image
                  src="/wisdom-phiri.jpg"
                  alt="Wisdom Phiri"
                  width={300}
                  height={300}
                  className="rounded-[50px] shadow-lg"
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-8 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              Our mission is simple:
            </h2>
          </div>

            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg mb-12">
              <div className="flex flex-col md:flex-row items-start md:space-x-6 space-y-4 md:space-y-0">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-chumaiq to-tomato-chumaiq rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xl md:text-2xl text-gray-800 mb-6 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                    To help you understand your business data—through plain language, clear visuals, and easy-to-read graphs.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-orange-chumaiq rounded-full"></div>
                      <p className="text-lg text-gray-700" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                        No complicated terms
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-orange-chumaiq rounded-full"></div>
                      <p className="text-lg text-gray-700" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                        No prior experience needed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          {/* Core Belief */}
          <div className="bg-gradient-to-r from-orange-chumaiq to-tomato-chumaiq rounded-2xl p-8 md:p-12 text-white text-center">
            <h3 className="text-2xl md:text-3xl font-semibold mb-6" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              Because I believe this deeply:
            </h3>
            <p className="text-xl md:text-2xl mb-6 text-orange-100" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              No one grows without understanding what's really going on.
            </p>
            <p className="text-lg md:text-xl text-orange-100" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              And that's exactly where ChumaIQ comes in—we're here to guide you.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              What Drives Us
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-chumaiq to-tomato-chumaiq rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                Simplicity First
              </h3>
              <p className="text-gray-600 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                We make complex business data simple to understand, so you can focus on growing your business.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-tomato-chumaiq to-salmon-chumaiq rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                Local Understanding
              </h3>
              <p className="text-gray-600 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Built by Malawians, for Malawians. We understand the unique challenges of local businesses.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-salmon-chumaiq to-orange-chumaiq rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                Data-Driven Growth
              </h3>
              <p className="text-gray-600 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Every feature we build is designed to help you make smarter, data-backed business decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section with Logo */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12 flex flex-col items-center">
            <div className="w-20 h-20 bg-gradient-to-br rounded-lg flex items-center justify-center">
              <Image src={"/chumaIQ logo.png"} alt="ChumaIQ Logo" width={64} height={64} className="ml-2 w-20 h-20" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              ChumaIQ
            </h3>
            <p className="text-sm text-gray-500" style={{ fontFamily: 'Roboto, Verdana, sans-serif' }}>
              Empowering Malawian Businesses
            </p>
          </div>
          <blockquote className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 leading-relaxed" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            "Our ability to understand data and act according to it is one of the biggest keys to success"
          </blockquote>

          <button className="bg-orange-chumaiq hover:bg-tomato-chumaiq text-white px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium inline-flex items-center space-x-2 cursor-pointer" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            <span>Try ChumaIQ today</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-gray-900 text-white">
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
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
              <Link href="/features" className="text-gray-300 hover:text-white transition-colors">Features</Link>
              <Link href="/about" className="text-gray-300 hover:text-white transition-colors">About</Link>
              <Link href="/#contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link>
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