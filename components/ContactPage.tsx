'use client';

import { useState } from 'react';
import { BarChart3, Phone, Mail, Send, Facebook, Twitter, Linkedin, MessageCircle, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import Image from 'next/image';
import Link from 'next/link';
export function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({ fullName: '', email: '', phone: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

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
            <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">About</Link>
            <Link href="/contact" className="text-orange-chumaiq font-medium">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24 bg-gradient-to-br from-white to-orange-light-chumaiq">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Have a question? Need help understanding your{" "}
            <span className="text-orange-chumaiq">data?</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed max-w-3xl mx-auto" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
            We're just one message away. Whether you're a business owner, startup founder, or just curious—we'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              Get in Touch
            </h2>
            <p className="text-lg text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              Fill out the form below and we'll get back to you within 24 hours
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12">
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <p className="text-green-800" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                  Thank you! Your message has been sent successfully. We'll get back to you soon.
                </p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center space-x-3">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <p className="text-red-800" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                  Sorry, there was an error sending your message. Please try again.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-gray-700" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="rounded-xl border-gray-200 focus:border-orange-chumaiq focus:ring-orange-chumaiq"
                    placeholder="Enter your full name"
                    style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="rounded-xl border-gray-200 focus:border-orange-chumaiq focus:ring-orange-chumaiq"
                    placeholder="Enter your email address"
                    style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-gray-700" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                  Phone Number (optional)
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="rounded-xl border-gray-200 focus:border-orange-chumaiq focus:ring-orange-chumaiq"
                  placeholder="+265 XXX XXX XXX"
                  style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-gray-700" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                  Message/Question *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="rounded-xl border-gray-200 focus:border-orange-chumaiq focus:ring-orange-chumaiq resize-none"
                  placeholder="Tell us how we can help you..."
                  style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto bg-orange-chumaiq hover:bg-tomato-chumaiq text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium inline-flex items-center justify-center space-x-2 cursor-pointer"
                style={{ fontFamily: 'Poppins, Arial, sans-serif' }}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Direct Contact Info */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
              Direct Contact
            </h2>
            <p className="text-lg text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
              Prefer to reach out directly? Here are other ways to connect
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-chumaiq to-tomato-chumaiq rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                    Call or WhatsApp
                  </h3>
                  <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                    Quick questions? Give us a call
                  </p>
                </div>
              </div>
              <p className="text-lg text-orange-chumaiq font-medium" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                +265 XXX XXX XXX
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-tomato-chumaiq to-salmon-chumaiq rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
                    Email Us
                  </h3>
                  <p className="text-gray-600" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                    Detailed inquiries welcome
                  </p>
                </div>
              </div>
              <p className="text-lg text-orange-chumaiq font-medium" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                hello@chumaiq.com
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-8 text-gray-900" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Follow Us
          </h2>
          <p className="text-lg text-gray-600 mb-8" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
            Stay updated with the latest features and business insights
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              href="https://www.facebook.com/chumaiq" 
              target='_blank'
              className="flex items-center space-x-3 bg-blue-50 hover:bg-blue-100 px-6 py-4 rounded-xl transition-colors duration-300 border border-blue-100"
            >
              <Facebook className="w-6 h-6 text-blue-600" />
              <span className="text-blue-600 font-medium" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Facebook
              </span>
            </Link>

            <Link 
              href="https://www.twitter.com/chumaiq" 
              target='_blank' 
              className="flex items-center space-x-3 bg-sky-50 hover:bg-sky-100 px-6 py-4 rounded-xl transition-colors duration-300 border border-sky-100"
            >
              <Twitter className="w-6 h-6 text-sky-600" />
              <span className="text-sky-600 font-medium" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                Twitter
              </span>
            </Link>

            <Link 
              href="https://www.linkedin.com/company/chumaiq"
              target='_blank'
              className="flex items-center space-x-3 bg-blue-50 hover:bg-blue-100 px-6 py-4 rounded-xl transition-colors duration-300 border border-blue-100"
            >
              <Linkedin className="w-6 h-6 text-blue-700" />
              <span className="text-blue-700 font-medium" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                LinkedIn
              </span>
            </Link>

            <Link 
              href="https://www.instagram.com/chumaiq" 
              target='_blank'
              className="flex items-center space-x-3 bg-green-50 hover:bg-green-100 px-6 py-4 rounded-xl transition-colors duration-300 border border-green-100"
            >
              <MessageCircle className="w-6 h-6 text-green-600" />
              <span className="text-green-600 font-medium" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
                WhatsApp
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-16 bg-gradient-to-r from-orange-chumaiq to-tomato-chumaiq">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-white" style={{ fontFamily: 'Poppins, Arial, sans-serif' }}>
            Every question matters. Every business deserves clarity.
          </h2>
          <p className="text-xl text-orange-100 mb-8" style={{ fontFamily: 'Inter, Helvetica, sans-serif' }}>
            Let's talk.
          </p>
          <Button
            className="bg-white text-orange-chumaiq hover:bg-gray-100 px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium cursor-pointer"
            style={{ fontFamily: 'Poppins, Arial, sans-serif' }}
          >
            Start Your Journey Today
          </Button>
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
              <a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a>
              <a href="/features" className="text-gray-300 hover:text-white transition-colors">Features</a>
              <a href="/about" className="text-gray-300 hover:text-white transition-colors">About</a>
              <a href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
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