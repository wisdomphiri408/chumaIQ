import { 
  PieChart, 
  TrendingUp, 
  Upload, 
  Smartphone, 
  MessageSquare, 
  Brain, 
  Users, 
  FileText,
  ArrowUp,
  ArrowDown,
  Calendar,
  DollarSign,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function FeaturesPage() {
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
            <Link href="/features" className="text-orange-chumaiq font-medium">Features</Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">About</Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24 bg-gradient-to-br from-white to-orange-light-chumaiq">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Powerful Features Built to{" "}
            <span className="text-orange-chumaiq">Help you Grow</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
            ChumaIQ helps you track, understand, and improve your business performance with ease.
          </p>
          <button className="bg-orange-chumaiq hover:bg-tomato-chumaiq text-white px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium cursor-pointer" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Start Free
          </button>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              Core Features
            </h2>
            <p className="text-xl text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              Everything you need to understand and grow your business
            </p>
          </div>

          {/* Feature 1: Sales Dashboard */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 md:order-1">
              <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br rounded-lg flex items-center justify-center">
              <Image src={"/chumaIQ logo.png"} alt="ChumaIQ Logo" width={24} height={24} className="ml-2" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                  Sales Dashboard
                </h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                See all your daily, weekly, and monthly sales at glance. Get instant insights into your business performance with beautiful, easy-to-understand visuals.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-gray-100 rounded-2xl p-8 shadow-lg">
                {/* Mock Dashboard */}
                <div className="bg-white rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-lg font-semibold" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>Sales Dashboard</h4>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">+23%</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>Today</p>
                      <p className="text-xl font-bold text-orange-chumaiq" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>MWK 45,000</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>This Week</p>
                      <p className="text-xl font-bold text-blue-600" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>MWK 280,000</p>
                    </div>
                  </div>
                  <div className="h-8 bg-gradient-to-r from-orange-chumaiq to-tomato-chumaiq rounded-full mb-4"></div>
                  <div className="flex space-x-4">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <DollarSign className="w-5 h-5 text-gray-400" />
                    <TrendingUp className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Visual Analytics */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="bg-gray-100 rounded-2xl p-8 shadow-lg">
                {/* Mock Chart */}
                <div className="bg-white rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-lg font-semibold" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>Sales Trends</h4>
                    <PieChart className="w-6 h-6 text-orange-chumaiq" />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>Jan</span>
                      <div className="w-24 bg-orange-200 rounded-full h-2"></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>Feb</span>
                      <div className="w-32 bg-orange-300 rounded-full h-2"></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>Mar</span>
                      <div className="w-40 bg-orange-chumaiq rounded-full h-2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-tomato-chumaiq to-salmon-chumaiq rounded-lg flex items-center justify-center">
                  <PieChart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                  Visual Analytics
                </h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Auto-generated charts to track trends and performance. No more guessing - see exactly what's working and what needs improvement.
              </p>
            </div>
          </div>

          {/* Feature 3: Product Insights */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 md:order-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-salmon-chumaiq to-orange-chumaiq rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                  Product Insights
                </h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Track which products are selling best and which ones need attention. Make data-driven decisions about your inventory and marketing.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-gray-100 rounded-2xl p-8 shadow-lg">
                {/* Mock Product Table */}
                <div className="bg-white rounded-xl p-6">
                  <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>Product Performance</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <span style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>Samsung Galaxy</span>
                      <ArrowUp className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <span style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>iPhone 15</span>
                      <ArrowUp className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                      <span style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>Headphones</span>
                      <ArrowDown className="w-5 h-5 text-orange-600" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 4: CSV Uploads */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="bg-gray-100 rounded-2xl p-8 shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <Upload className="w-16 h-16 text-orange-chumaiq mx-auto mb-4" />
                  <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                    Drag & drop your CSV file
                  </p>
                  <button className="mt-4 px-6 py-2 bg-orange-chumaiq text-white rounded-lg text-sm font-medium">
                    Upload File
                  </button>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-chumaiq to-tomato-chumaiq rounded-lg flex items-center justify-center">
                  <Upload className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                  Simple CSV Uploads
                </h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Upload your sales data with one click, or enter manually. ChumaIQ works with your existing data to provide instant insights.
              </p>
            </div>
          </div>

          {/* Feature 5: Mobile Friendly */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-tomato-chumaiq to-salmon-chumaiq rounded-lg flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                  Mobile Friendly
                </h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Works perfectly on phones for business owners on the move. Track sales, check insights, and make decisions anywhere, anytime.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-gray-100 rounded-2xl p-8 shadow-lg flex justify-center">
                {/* Mock Phone */}
                <div className="w-48 h-80 bg-gray-900 rounded-3xl p-1">
                  <div className="w-full h-full bg-white rounded-3xl p-4">
                    <div className="flex items-center justify-between mb-4">
            <div className="w-8 h-8 bg-gradient-to-br rounded-lg flex items-center justify-center">
              <Image src={"/chumaIQ logo.png"} alt="ChumaIQ Logo" width={20} height={20} className="ml-2" />
            </div>
                      <span className="text-sm font-bold">ChumaIQ</span>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-orange-50 p-3 rounded-lg">
                        <p className="text-xs">Today's Sales</p>
                        <p className="font-bold text-orange-chumaiq">MWK 45,000</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs">Top Product</p>
                        <p className="font-bold">Samsung Galaxy</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              Coming Soon
            </h2>
            <p className="text-xl text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              Exciting features we're working on for you
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                WhatsApp Integration
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Connect directly with your WhatsApp business to track sales automatically.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                AI-Generated Business Tips
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Get personalized recommendations to grow your business based on your data.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                Multi-User Support
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Add team members and manage permissions for your business account.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold mb-3" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                PDF Export
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Export your reports and analytics as professional PDF documents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16 bg-gradient-to-r from-orange-chumaiq to-tomato-chumaiq">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-white" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Start Tracking Your Sales Today
          </h2>
          <p className="text-xl text-orange-100 mb-8" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
            Join hundreds of Malawian businesses already growing with ChumaIQ's powerful features.
          </p>
          <button className="bg-white text-orange-chumaiq hover:bg-gray-100 px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium cursor-pointer" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Try ChumaIQ Free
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
              <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link>
              <Link href="/about" className="text-gray-300 hover:text-white transition-colors">About</Link>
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