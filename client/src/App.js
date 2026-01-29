import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

// Navigation Component
function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white border-b border-slate-200">
      <nav className="max-w-6xl mx-auto px-6 lg:px-8 py-5">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/images/karmatech.jpg"
              alt="KarmaTech"
              className="h-8 w-auto"
            />
            <span className="text-xl font-normal tracking-wide text-slate-900">
              <span className="font-medium">Karma</span>Tech
            </span>
          </Link>
          <div className="flex items-center space-x-8">
            <Link
              to="/products"
              className={`text-sm transition-colors ${
                isActive("/products")
                  ? "text-blue-600"
                  : "text-slate-600 hover:text-blue-600"
              }`}
            >
              Products
            </Link>
            <Link
              to="/resources"
              className={`text-sm transition-colors ${
                isActive("/resources")
                  ? "text-blue-600"
                  : "text-slate-600 hover:text-blue-600"
              }`}
            >
              Resources
            </Link>
            <Link
              to="/about"
              className={`text-sm transition-colors ${
                isActive("/about")
                  ? "text-blue-600"
                  : "text-slate-600 hover:text-blue-600"
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-sm bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

// Footer Component
function Footer() {
  const [newsletter, setNewsletter] = useState("");

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
    setNewsletter("");
  };

  return (
    <footer className="bg-slate-900 py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Newsletter */}
        <div className="text-center mb-12 pb-12 border-b border-slate-800">
          <h3 className="text-xl font-light text-white mb-3">Stay Updated</h3>
          <p className="text-slate-400 text-sm mb-6">
            Get insights on ERP and AI integration for your business.
          </p>
          <form
            onSubmit={handleNewsletterSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={newsletter}
              onChange={(e) => setNewsletter(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Footer Links */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <img
              src="/images/karmatech.jpg"
              alt="KarmaTech"
              className="h-8 w-auto"
            />
            <span className="text-xl font-normal tracking-wide text-white">
              <span className="font-medium">Karma</span>Tech
            </span>
          </div>
          <div className="flex items-center space-x-8">
            <Link
              to="/products"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              Products
            </Link>
            <Link
              to="/resources"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              Resources
            </Link>
            <Link
              to="/about"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              Contact
            </Link>
          </div>
          <p className="text-sm text-slate-500">
            &copy; 2026 KarmaTech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Home Page
function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/conny-schneider-pREq0ns_p_E-unsplash.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/30"></div>
        </div>
        {/* Content */}
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-light text-slate-900 leading-tight mb-6">
              AI-Powered ERP Solutions
            </h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Custom ERP systems and AI integration for small and medium
              businesses. Streamline operations, reduce costs, and scale with
              confidence.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Request a Quote
              </Link>
              <Link
                to="/resources"
                className="border border-slate-300 text-slate-700 px-8 py-3 rounded-full text-sm font-medium hover:border-slate-400 hover:bg-slate-50 transition-colors"
              >
                See Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos Trust Bar */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <p className="text-xs text-slate-400 uppercase tracking-wide text-center mb-8">
            Trusted by companies across industries
          </p>
          <div className="flex justify-center items-center gap-12 flex-wrap">
            <div className="w-24 h-8 bg-slate-100 rounded"></div>
            <div className="w-24 h-8 bg-slate-100 rounded"></div>
            <div className="w-24 h-8 bg-slate-100 rounded"></div>
            <div className="w-24 h-8 bg-slate-100 rounded"></div>
            <div className="w-24 h-8 bg-slate-100 rounded"></div>
            <div className="w-24 h-8 bg-slate-100 rounded"></div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-5xl lg:text-5xl font-light text-slate-600 mb-4">
            Value. Performance. Trust.
          </p>
          <p className="text-xl text-slate-900 leading-relaxed max-w-5xl mx-auto">
            KarmaTech offers enterprise-grade performance at prices that work
            for businesses of all sizes, with the speed and reliability you can
            count on to drive better outcomes in critical moments.
          </p>
        </div>
      </section>

      {/* What We Do Section - Horizontal Scroll */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-slate-900">What We Do</h2>
          </div>
        </div>
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 px-6 lg:px-8 w-max mx-auto">
            <Link
              to="/solutions"
              className="w-72 flex-shrink-0 border border-slate-200 rounded-2xl hover:border-blue-200 hover:shadow-sm transition-all overflow-hidden"
            >
              <img
                src="/images/priscilla-du-preez-nNMBa7Y1Ymk-unsplash.jpg"
                alt="Custom ERP Development"
                className="w-full h-40 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-3">
                  Custom ERP Development
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Tailored ERP systems built for your specific business
                  processes and workflows.
                </p>
              </div>
            </Link>
            <Link
              to="/solutions"
              className="w-72 flex-shrink-0 border border-slate-200 rounded-2xl hover:border-blue-200 hover:shadow-sm transition-all overflow-hidden"
            >
              <img
                src="/images/steve-johnson-_0iV9LmPDn0-unsplash.jpg"
                alt="AI Integration"
                className="w-full h-40 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-3">
                  AI Integration
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Enhance your systems with intelligent automation, document
                  processing, and analytics.
                </p>
              </div>
            </Link>
            <Link
              to="/solutions"
              className="w-72 flex-shrink-0 border border-slate-200 rounded-2xl hover:border-blue-200 hover:shadow-sm transition-all overflow-hidden"
            >
              <img
                src="/images/headway-jfR5wu2hMI0-unsplash.jpg"
                alt="Implementation and Support"
                className="w-full h-40 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-3">
                  Implementation & Support
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  End-to-end deployment, training, and ongoing support to ensure
                  your success.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Explore Our Products Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 mb-12">
          <h2 className="text-3xl font-light text-slate-900">
            Explore Our Products
          </h2>
          <p className="text-slate-600 mt-4">
            Agentic AI applications built for enterprise operations
          </p>
        </div>
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 px-6 lg:px-8 w-max mx-auto">
            <Link
              to="/products"
              className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-200 hover:shadow-sm transition-all"
            >
              <img
                src="/images/steve-johnson-_0iV9LmPDn0-unsplash.jpg"
                alt="Agentic AI"
                className="w-full h-44 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Agentic AI Applications
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Intelligent AI automation with full governance and human
                  oversight built in.
                </p>
              </div>
            </Link>
            <Link
              to="/products"
              className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-200 hover:shadow-sm transition-all"
            >
              <img
                src="/images/headway-jfR5wu2hMI0-unsplash.jpg"
                alt="Karma EDR"
                className="w-full h-44 object-cover"
              />
              <div className="p-6">
                <span className="text-xs font-medium text-blue-600">
                  Karma EDR
                </span>
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Intelligent Project Management
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  AI-powered planning, tracking, and reporting for project-based
                  businesses.
                </p>
              </div>
            </Link>
            <Link
              to="/products"
              className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-200 hover:shadow-sm transition-all"
            >
              <img
                src="/images/austin-distel-mpN7xjKQ_Ns-unsplash.jpg"
                alt="Karma EAR"
                className="w-full h-44 object-cover"
              />
              <div className="p-6">
                <span className="text-xs font-medium text-blue-600">
                  Karma EAR
                </span>
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Enterprise Automation Platform
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Multi-agent AI system that runs your operations 24/7 across
                  departments.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* By Industry Section - Horizontal Scroll */}
      <section className="py-20 lg:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-slate-900">By Industry</h2>
            <p className="text-slate-600 mt-4">
              Solutions tailored to your sector
            </p>
          </div>
        </div>
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 px-6 lg:px-8 w-max mx-auto">
            <Link
              to="/industries"
              className="w-44 flex-shrink-0 p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                <div className="w-5 h-5 bg-blue-200 rounded"></div>
              </div>
              <h3 className="font-medium text-slate-900">Construction</h3>
            </Link>
            <Link
              to="/industries"
              className="w-44 flex-shrink-0 p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                <div className="w-5 h-5 bg-blue-200 rounded"></div>
              </div>
              <h3 className="font-medium text-slate-900">Manufacturing</h3>
            </Link>
            <Link
              to="/industries"
              className="w-44 flex-shrink-0 p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                <div className="w-5 h-5 bg-blue-200 rounded"></div>
              </div>
              <h3 className="font-medium text-slate-900">HR Services</h3>
            </Link>
            <Link
              to="/industries"
              className="w-44 flex-shrink-0 p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                <div className="w-5 h-5 bg-blue-200 rounded"></div>
              </div>
              <h3 className="font-medium text-slate-900">Water Utilities</h3>
            </Link>
            <Link
              to="/industries"
              className="w-44 flex-shrink-0 p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                <div className="w-5 h-5 bg-blue-200 rounded"></div>
              </div>
              <h3 className="font-medium text-slate-900">EPC</h3>
            </Link>
            <Link
              to="/industries"
              className="w-44 flex-shrink-0 p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-sm transition-all group"
            >
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                <div className="w-5 h-5 bg-blue-200 rounded"></div>
              </div>
              <h3 className="font-medium text-slate-900">IT Services</h3>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-24 bg-blue-600">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-light text-white mb-6">
            Ready to get started?
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full text-sm font-medium hover:bg-blue-50 transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}

// About Page
function AboutPage() {
  return (
    <div className="py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 mb-16 items-center">
          <div>
            <h1 className="text-4xl font-light text-slate-900 mb-8">
              About KarmaTech
            </h1>
            <div className="space-y-6 text-slate-600 leading-relaxed">
              <p>
                KarmaTech was founded to solve a simple problem: small and
                medium businesses deserve the same powerful ERP and AI tools
                that large enterprises use, without the complexity or cost.
              </p>
              <p>
                We specialize in building custom ERP systems and integrating AI
                capabilities for businesses in construction, manufacturing, HR
                services, water utilities, EPC, and IT services. Our team brings
                decades of combined experience in enterprise software
                development and implementation.
              </p>
              <p>
                Every solution we deliver is tailored to your specific
                workflows. We don't believe in one-size-fits-all software. We
                believe in understanding your business first, then building the
                right tools to help you operate more efficiently.
              </p>
            </div>
          </div>
          <div>
            <img
              src="/images/austin-distel-mpN7xjKQ_Ns-unsplash.jpg"
              alt="KarmaTech team"
              className="rounded-2xl w-full h-auto"
            />
          </div>
        </div>

        {/* Partner Logos */}
        <div className="mb-16">
          <h2 className="text-2xl font-light text-slate-900 mb-8">
            Our Partners
          </h2>
          <div className="flex items-center gap-12 flex-wrap">
            <div className="w-28 h-10 bg-slate-100 rounded"></div>
            <div className="w-28 h-10 bg-slate-100 rounded"></div>
            <div className="w-28 h-10 bg-slate-100 rounded"></div>
            <div className="w-28 h-10 bg-slate-100 rounded"></div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-slate-50 rounded-2xl p-12 text-center">
          <h2 className="text-2xl font-light text-slate-900 mb-4">
            Let's talk about your project
          </h2>
          <p className="text-slate-600 mb-8">
            We'd love to learn about your business and how we can help.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}

// Products Page
function ProductsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-light text-slate-900 leading-tight mb-6">
              Build and deploy AI agents with transparency and control
            </h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              KarmaTech delivers intelligent AI automation for enterprise
              operations. Our agentic AI solutions handle routine tasks,
              optimize workflows, and scale with your business - with full
              governance and human oversight built in.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Request a Quote
              </Link>
              <Link
                to="/contact"
                className="border border-slate-300 text-slate-700 px-8 py-3 rounded-full text-sm font-medium hover:border-slate-400 hover:bg-slate-50 transition-colors"
              >
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props - Horizontal Scroll */}
      <section className="py-16 bg-white">
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 px-6 lg:px-8 w-max mx-auto">
            <div className="w-72 flex-shrink-0 p-6 bg-slate-50 rounded-xl">
              <h3 className="text-base font-medium text-slate-900 mb-3">
                Intelligence that scales across your enterprise
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Whether it's one department or your entire organization, our AI
                agents are built to grow with you.
              </p>
            </div>
            <div className="w-72 flex-shrink-0 p-6 bg-slate-50 rounded-xl">
              <h3 className="text-base font-medium text-slate-900 mb-3">
                Built-in trust & governance
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Governance and transparency aren't afterthoughts - they're
                embedded into everything we do.
              </p>
            </div>
            <div className="w-72 flex-shrink-0 p-6 bg-slate-50 rounded-xl">
              <h3 className="text-base font-medium text-slate-900 mb-3">
                The perfect balance of human control & AI autonomy
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Let AI handle routine work autonomously, but keep human
                oversight where critical decisions matter.
              </p>
            </div>
            <div className="w-72 flex-shrink-0 p-6 bg-slate-50 rounded-xl">
              <h3 className="text-base font-medium text-slate-900 mb-3">
                Two decades of enterprise experience
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We've built systems for construction, manufacturing, and
                operations-focused companies. We know how businesses actually
                work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Differentiates - Horizontal Scroll Cards */}
      <section className="py-20 lg:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 mb-12">
          <h2 className="text-3xl font-light text-slate-900">
            What Differentiates KarmaTech AI
          </h2>
        </div>
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 px-6 lg:px-8 w-max mx-auto">
            <div className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <img
                src="/images/priscilla-du-preez-nNMBa7Y1Ymk-unsplash.jpg"
                alt="Custom Integration"
                className="w-full h-40 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Custom Integration
                </h3>
                <p className="text-sm text-blue-600 font-medium mb-2">
                  Built for your workflows, not generic templates
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Our AI agents integrate with your existing ERP systems and
                  business processes. We build automation that fits how you
                  already work.
                </p>
              </div>
            </div>
            <div className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <img
                src="/images/steve-johnson-_0iV9LmPDn0-unsplash.jpg"
                alt="Human/AI Balance"
                className="w-full h-40 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Human/AI Balance
                </h3>
                <p className="text-sm text-blue-600 font-medium mb-2">
                  You decide where AI acts autonomously
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Set clear boundaries for when AI executes automatically and
                  when it escalates to humans. Full control over risk levels and
                  decision authority.
                </p>
              </div>
            </div>
            <div className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <img
                src="/images/luke-jones-tBvF46kmwBw-unsplash.jpg"
                alt="Transparency"
                className="w-full h-40 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Transparency
                </h3>
                <p className="text-sm text-blue-600 font-medium mb-2">
                  Every decision is explainable and auditable
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Built-in logging, approval trails, and governance ensure you
                  can explain why AI made any decision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our AI Solutions */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-light text-slate-900 mb-12">
            Our AI Solutions
          </h2>

          <div className="space-y-12">
            {/* Karma EDR */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <img
                  src="/images/headway-jfR5wu2hMI0-unsplash.jpg"
                  alt="Karma EDR"
                  className="w-full h-64 lg:h-full object-cover"
                />
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
                      Karma EDR
                    </span>
                  </div>
                  <h3 className="text-2xl font-medium text-slate-900 mb-4">
                    Intelligent Project Management
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    Project management powered by AI agents that automate
                    planning, tracking, and reporting. EDR combines traditional
                    project controls with AI automation.
                  </p>
                  <div className="mb-6">
                    <p className="text-sm font-medium text-slate-900 mb-3">
                      Core capabilities:
                    </p>
                    <ul className="space-y-2 text-sm text-slate-600">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        Multi-level project breakdown and work tracking
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        Real-time cost and profitability monitoring
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        Automated approval workflows and gate reviews
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        AI-powered schedule optimization
                      </li>
                    </ul>
                  </div>
                  <p className="text-sm text-slate-500">
                    Best for: Construction, EPC, manufacturing, IT services
                  </p>
                </div>
              </div>
            </div>

            {/* Karma EAR */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <img
                  src="/images/austin-distel-mpN7xjKQ_Ns-unsplash.jpg"
                  alt="Karma EAR"
                  className="w-full h-64 lg:h-full object-cover"
                />
                <div className="p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
                      Karma EAR
                    </span>
                  </div>
                  <h3 className="text-2xl font-medium text-slate-900 mb-4">
                    Enterprise Automation Platform
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    Multi-agent AI system that runs your operations 24/7 across
                    departments. EAR deploys intelligent agents across HR,
                    finance, operations, and projects.
                  </p>
                  <div className="mb-6">
                    <p className="text-sm font-medium text-slate-900 mb-3">
                      Core capabilities:
                    </p>
                    <ul className="space-y-2 text-sm text-slate-600">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        Cross-department workflow automation
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        Multi-agent orchestration
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        Real-time dashboards and analytics
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        Custom business rules and governance
                      </li>
                    </ul>
                  </div>
                  <p className="text-sm text-slate-500">
                    Best for: All enterprise operations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Use Cases - Horizontal Scroll */}
      <section className="py-20 lg:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 mb-12">
          <h2 className="text-3xl font-light text-slate-900">
            Industry Use Cases
          </h2>
        </div>
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 px-6 lg:px-8 w-max">
            <div className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl p-6">
              <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                Construction
              </span>
              <h3 className="text-lg font-medium text-slate-900 mt-2 mb-3">
                Scalable Project & Resource Management
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                AI agents manage crew scheduling, subcontractor coordination,
                and project documentation. Analyze project data in real time,
                predict delays before they happen, and maintain compliance.
              </p>
            </div>
            <div className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl p-6">
              <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                Manufacturing
              </span>
              <h3 className="text-lg font-medium text-slate-900 mt-2 mb-3">
                Predictive Operations & Quality Compliance
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                AI agents monitor production workflows, detect anomalies, and
                automate compliance documentation. Process ISO forms and quality
                tracking automatically.
              </p>
            </div>
            <div className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl p-6">
              <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                HR Services
              </span>
              <h3 className="text-lg font-medium text-slate-900 mt-2 mb-3">
                Automated Onboarding & Worker Placement
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Transform employee management with AI agents that handle
                onboarding workflows, optimize worker placement, and streamline
                payroll processing.
              </p>
            </div>
            <div className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl p-6">
              <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                Water Utilities
              </span>
              <h3 className="text-lg font-medium text-slate-900 mt-2 mb-3">
                Asset Management & Compliance Automation
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                AI agents track assets, automate compliance reporting, and
                optimize operational workflows. Monitor infrastructure in real
                time with complete audit trails.
              </p>
            </div>
            <div className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl p-6">
              <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                EPC Firms
              </span>
              <h3 className="text-lg font-medium text-slate-900 mt-2 mb-3">
                Integrated Project Delivery
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Manage complex engineering projects with AI-powered resource
                allocation, technical documentation automation, and real-time
                cost tracking.
              </p>
            </div>
            <div className="w-80 flex-shrink-0 bg-white border border-slate-200 rounded-2xl p-6">
              <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                IT Services
              </span>
              <h3 className="text-lg font-medium text-slate-900 mt-2 mb-3">
                Client Management & Service Delivery
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Automate client onboarding, resource scheduling, and service
                delivery workflows. AI agents handle routine tasks while you
                focus on delivering value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Horizontal Scroll Cards */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 mb-12">
          <h2 className="text-3xl font-light text-slate-900">How It Works</h2>
        </div>
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-6 px-6 lg:px-8 w-max mx-auto">
            <div className="w-72 flex-shrink-0 bg-slate-50 rounded-2xl overflow-hidden">
              <div className="h-32 bg-slate-200 flex items-center justify-center">
                <span className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg font-medium">
                  1
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Assessment
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We analyze your workflows and identify where AI can deliver
                  the highest impact with the lowest risk.
                </p>
              </div>
            </div>
            <div className="w-72 flex-shrink-0 bg-slate-50 rounded-2xl overflow-hidden">
              <div className="h-32 bg-slate-200 flex items-center justify-center">
                <span className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg font-medium">
                  2
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Design
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Custom AI agents are built and integrated with your existing
                  systems. You set the rules for autonomy.
                </p>
              </div>
            </div>
            <div className="w-72 flex-shrink-0 bg-slate-50 rounded-2xl overflow-hidden">
              <div className="h-32 bg-slate-200 flex items-center justify-center">
                <span className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg font-medium">
                  3
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Deploy
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  AI agents handle routine work 24/7 while escalating exceptions
                  to your team.
                </p>
              </div>
            </div>
            <div className="w-72 flex-shrink-0 bg-slate-50 rounded-2xl overflow-hidden">
              <div className="h-32 bg-slate-200 flex items-center justify-center">
                <span className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg font-medium">
                  4
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Governance
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Built-in governance and explainability ensure trusted outcomes
                  with complete visibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-blue-600">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-light text-white mb-6">
            Ready to see AI agents in action?
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full text-sm font-medium hover:bg-blue-50 transition-colors"
          >
            Request a Demo
          </Link>
        </div>
      </section>
    </>
  );
}

// Solutions Page
function SolutionsPage() {
  return (
    <div className="py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 mb-16 items-center">
          <div>
            <h1 className="text-4xl font-light text-slate-900 mb-6">
              Solutions
            </h1>
            <p className="text-lg text-slate-600">
              End-to-end ERP and AI solutions designed to streamline your
              operations.
            </p>
          </div>
          <div>
            <img
              src="/images/luke-jones-tBvF46kmwBw-unsplash.jpg"
              alt="Technology"
              className="rounded-2xl w-full h-auto"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 border border-slate-200 rounded-2xl">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
              <div className="w-6 h-6 bg-blue-200 rounded"></div>
            </div>
            <h2 className="text-xl font-medium text-slate-900 mb-3">
              ERP Systems
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Custom-built enterprise resource planning systems that unify your
              business processes, from finance and HR to operations and supply
              chain.
            </p>
          </div>

          <div className="p-8 border border-slate-200 rounded-2xl">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
              <div className="w-6 h-6 bg-blue-200 rounded"></div>
            </div>
            <h2 className="text-xl font-medium text-slate-900 mb-3">
              Workflow Automation
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Automate repetitive tasks and approval processes. Reduce manual
              work and eliminate bottlenecks across your organization.
            </p>
          </div>

          <div className="p-8 border border-slate-200 rounded-2xl">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
              <div className="w-6 h-6 bg-blue-200 rounded"></div>
            </div>
            <h2 className="text-xl font-medium text-slate-900 mb-3">
              Document Intelligence
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              AI-powered document processing that extracts, classifies, and
              routes information from invoices, contracts, and forms
              automatically.
            </p>
          </div>

          <div className="p-8 border border-slate-200 rounded-2xl">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
              <div className="w-6 h-6 bg-blue-200 rounded"></div>
            </div>
            <h2 className="text-xl font-medium text-slate-900 mb-3">
              Business Intelligence
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Real-time dashboards and reporting that give you visibility into
              your operations. Make data-driven decisions with confidence.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-slate-50 rounded-2xl p-12 text-center">
          <h2 className="text-2xl font-light text-slate-900 mb-4">
            Need a custom solution?
          </h2>
          <p className="text-slate-600 mb-8">
            Tell us about your requirements and we'll design a solution that
            fits.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </div>
  );
}

// Industries Page
function IndustriesPage() {
  const industries = [
    {
      name: "Construction",
      description:
        "Project management, resource allocation, and job costing solutions tailored for construction firms. Track projects from bid to completion with real-time visibility.",
    },
    {
      name: "Manufacturing",
      description:
        "Production planning, inventory management, and quality control systems. Optimize your shop floor operations and reduce waste.",
    },
    {
      name: "HR Services",
      description:
        "Staffing, payroll, and workforce management solutions for HR service providers. Streamline placements and manage contractor relationships efficiently.",
    },
    {
      name: "Water Utilities",
      description:
        "Asset management, work order systems, and regulatory compliance tools for water and wastewater utilities. Maintain infrastructure and serve customers better.",
    },
    {
      name: "EPC",
      description:
        "Engineering, procurement, and construction project management. Coordinate complex projects across multiple disciplines and stakeholders.",
    },
    {
      name: "IT Services",
      description:
        "Professional services automation, time tracking, and project billing for IT consultancies. Manage engagements and maximize utilization.",
    },
  ];

  return (
    <div className="py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-4xl font-light text-slate-900 mb-6">
            Industries
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            We build solutions for businesses that make things, build things,
            and serve people.
          </p>
        </div>

        <div className="space-y-6">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="p-8 border border-slate-200 rounded-2xl hover:border-blue-200 transition-colors"
            >
              <h2 className="text-xl font-medium text-slate-900 mb-3">
                {industry.name}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Resources Page
function ResourcesPage() {
  const caseStudies = [
    {
      industry: "Manufacturing",
      company: "Regional equipment manufacturer",
      challenge:
        "Manual inventory tracking causing stockouts and overstock situations",
      result:
        "40% reduction in inventory carrying costs, 99% order fulfillment rate",
    },
    {
      industry: "Construction",
      company: "Commercial construction firm",
      challenge:
        "Disconnected systems for project management, accounting, and field operations",
      result: "Unified platform reduced administrative overhead by 30%",
    },
    {
      industry: "HR Services",
      company: "Multi-state staffing agency",
      challenge:
        "Time-consuming manual processes for contractor onboarding and payroll",
      result: "Automated workflows cut processing time from days to hours",
    },
    {
      industry: "Water Utilities",
      company: "Municipal water district",
      challenge: "Aging work order system with no mobile capabilities",
      result:
        "Modern system with mobile access improved field crew productivity by 25%",
    },
  ];

  return (
    <div className="py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-4xl font-light text-slate-900 mb-6">
            Case Studies
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Real results from real projects. See how we've helped businesses
            like yours.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="p-8 border border-slate-200 rounded-2xl hover:shadow-sm transition-shadow"
            >
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full mb-4">
                {study.industry}
              </span>
              <h3 className="text-lg font-medium text-slate-900 mb-4">
                {study.company}
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-slate-500">Challenge: </span>
                  <span className="text-slate-600">{study.challenge}</span>
                </div>
                <div>
                  <span className="text-slate-500">Result: </span>
                  <span className="text-slate-900 font-medium">
                    {study.result}
                  </span>
                </div>
              </div>
              <button className="mt-6 text-blue-600 text-sm font-medium hover:text-blue-700">
                Read more →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Contact Page
function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    message: "",
  });

  const industries = [
    "Select your industry",
    "Construction",
    "Manufacturing",
    "HR Services",
    "Water Utilities",
    "EPC",
    "IT Services",
    "Other",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for reaching out! We will contact you shortly.");
  };

  const inputClass =
    "w-full px-4 py-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white";
  const labelClass = "block text-sm text-slate-600 mb-2";

  return (
    <div className="py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h1 className="text-4xl font-light text-slate-900 mb-4">
              Contact Us
            </h1>
            <p className="text-slate-600 mb-8">
              Tell us about your project and we'll get back to you within one
              business day.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className={labelClass}>Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Company *</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Industry *</label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  {industries.map((ind) => (
                    <option
                      key={ind}
                      value={ind === "Select your industry" ? "" : ind}
                    >
                      {ind}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className={inputClass}
                  placeholder="Tell us about your project"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="lg:pl-8">
            <div className="bg-slate-50 rounded-2xl p-8 mb-8">
              <h2 className="text-lg font-medium text-slate-900 mb-6">
                Get in Touch
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Email</p>
                  <p className="text-slate-900">contact@karmatech.com</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Phone</p>
                  <p className="text-slate-900">(555) 123-4567</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-8">
              <h2 className="text-lg font-medium text-slate-900 mb-4">
                What happens next?
              </h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-xs text-blue-600 font-medium flex-shrink-0">
                    1
                  </span>
                  <span>
                    We'll review your message and get back to you within one
                    business day.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-xs text-blue-600 font-medium flex-shrink-0">
                    2
                  </span>
                  <span>
                    We'll schedule a call to learn more about your business and
                    requirements.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-xs text-blue-600 font-medium flex-shrink-0">
                    3
                  </span>
                  <span>
                    We'll provide a proposal tailored to your specific needs.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-light flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
