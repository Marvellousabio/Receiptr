"use client"
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Navbar from '@/components/Navbar';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Home() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-950 text-white min-h-screen flex items-center pt-16 mesh-gradient noise-overlay">
        {/* Futuristic Grid Background */}
        <div className="absolute inset-0 futuristic-grid" />

        {/* Huly.io-style Mesh Gradient Orbs */}
        <div className="absolute top-0 left-0 w-[800px] h-[800px] pointer-events-none overflow-hidden">
          <div className="mesh-orb mesh-orb-purple w-[500px] h-[500px] top-20 left-20" />
          <div className="mesh-orb mesh-orb-cyan w-[400px] h-[400px] top-40 left-1/3" />
        </div>
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] pointer-events-none overflow-hidden">
          <div className="mesh-orb mesh-orb-pink w-[450px] h-[450px] bottom-20 right-20" />
          <div className="mesh-orb mesh-orb-blue w-[350px] h-[350px] bottom-40 right-1/3" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none">
          <div className="mesh-orb mesh-orb-cyan w-[300px] h-[300px] opacity-40" />
        </div>

        {/* Animated Gradient Orbs (Legacy) */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 blur-[120px] rounded-full mix-blend-screen orb-1" />
        </div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] opacity-15 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-rose-600 blur-[100px] rounded-full mix-blend-screen orb-2" />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="particle" />
          <div className="particle" />
          <div className="particle" />
          <div className="particle" />
          <div className="particle" />
          <div className="particle" />
          <div className="particle" />
          <div className="particle" />
          <div className="particle" />
        </div>

        {/* Scan Lines Effect */}
        <div className="absolute inset-0 scan-lines pointer-events-none" />

        {/* Glowing Accent Lines */}
        <div className="absolute top-1/4 left-0 w-px h-32 bg-gradient-to-b from-transparent via-blue-500/50 to-transparent float-animation" />
        <div className="absolute top-1/3 right-0 w-px h-48 bg-gradient-to-b from-transparent via-purple-500/50 to-transparent float-animation-delayed" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-cyan-400 to-fuchsia-400 text-gradient-animate glow-text heading-glow">
                Create Professional
                <span className="block text-white mt-2 gradient-text-vibrant">Receipts &amp; Invoices</span>
              </h1>
            </motion.div>
            <motion.p
              className="text-xl text-blue-100/80 mb-10 max-w-2xl mx-auto font-light tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Generate branded receipts and invoices with automatic totals, VAT, and shareable PDF-ready documents.
              Perfect for modern businesses, freelancers, and service providers.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Link
                href="/create?mode=try"
                className="relative px-10 py-5 bg-white text-slate-950 rounded-full text-lg font-bold hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(124,58,237,0.5)] group overflow-hidden btn-3d btn-glow btn-glow-enhanced"
              >
                <span className="relative z-10">Try it Free</span>
                <div className="absolute inset-0 h-full w-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-400 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              </Link>

              <Link
                href="/login"
                className="px-10 py-5 rounded-full text-lg font-medium text-white border border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all duration-300 glow-effect btn-glow-secondary"
              >
                Sign In
              </Link>
            </motion.div>

            {/* Floating decorative elements */}
            <motion.div
              className="absolute -left-20 top-1/4 opacity-20"
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-20 h-20 border border-blue-500 rounded-lg rotate-12" />
            </motion.div>
            <motion.div
              className="absolute -right-16 bottom-1/4 opacity-20"
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-16 h-16 border border-purple-500 rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Problem Section - Huly.io Inspired */}
      <div className="py-24 section-radial section-particles relative noise-overlay">
        {/* Background gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] pointer-events-none">
          <div className="mesh-orb mesh-orb-pink w-full h-full opacity-40" />
        </div>
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] pointer-events-none">
          <div className="mesh-orb mesh-orb-cyan w-full h-full opacity-40" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 gradient-text-warm heading-glow">
              The Receipt Problem in Lagos
            </h2>
            <p className="text-lg text-blue-100/70 max-w-2xl mx-auto">
              75% of small businesses don&apos;t provide receipts to customers after purchase, and those that do lack accessible solutions.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {/* Problem Card */}
            <motion.div
              className="futuristic-card p-8 glow-border"
              variants={itemVariants}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-red-500/20">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">The Problem</h3>
              <p className="text-blue-100/70 mb-4 leading-relaxed">
                In Lagos, 75% of small businesses fail to provide receipts to customers after transactions. Even when receipts are issued, they often aren&apos;t accessible anytime, leading to stressful situations where customers must return to sellers to retrieve lost receipts.
              </p>
              <p className="text-blue-100/60 leading-relaxed">
                This is not only inconvenient but also economically inefficient for both businesses and customers.
              </p>
            </motion.div>

            {/* Solution Card */}
            <motion.div
              className="futuristic-card p-8 glow-border"
              variants={itemVariants}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">The Solution</h3>
              <p className="text-blue-100/70 mb-4 leading-relaxed">
                Receiptr is an online receipt generator designed to solve this problem. Register your account, set up your business name and details, choose from preferred templates, and generate professional receipts instantly.
              </p>
              <p className="text-blue-100/60 leading-relaxed">
                Each receipt includes your business details, transaction information, and a unique code for online viewing anytime. Print as PDF, download as image, and share via email or social media.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Features Section - Huly.io Inspired */}
      <div id="features" className="py-24 section-radial section-particles relative overflow-hidden noise-overlay">
        {/* Animated background elements */}
        <div className="absolute top-1/4 right-0 w-[300px] h-[300px] pointer-events-none">
          <div className="mesh-orb mesh-orb-purple w-full h-full" />
        </div>
        <div className="absolute bottom-1/4 left-0 w-[250px] h-[250px] pointer-events-none">
          <div className="mesh-orb mesh-orb-cyan w-full h-full" />
        </div>
        {/* Pulsing lights */}
        <div className="pulse-light pulse-light-1" />
        <div className="pulse-light pulse-light-2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-vibrant heading-glow">
              Why Choose Receiptr?
            </h2>
            <p className="text-lg text-blue-100/70 max-w-2xl mx-auto">
              Everything you need to manage receipts professionally
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {/* Feature 1 */}
            <motion.div
              className="feature-card-3d card-3d-glow"
              variants={itemVariants}
            >
              <div className="feature-card-inner">
                <div className="feature-icon mx-auto mb-6 glow-bloom">
                  <svg className="w-8 h-8 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:gradient-text-vibrant transition-all">Instant Generation</h3>
                <p className="text-blue-100/70 leading-relaxed">Create professional receipts in seconds with our easy-to-use interface.</p>
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              className="feature-card-3d card-3d-glow"
              variants={itemVariants}
            >
              <div className="feature-card-inner">
                <div className="feature-icon mx-auto mb-6 glow-bloom">
                  <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:gradient-text-vibrant transition-all">Easy Sharing</h3>
                <p className="text-blue-100/70 leading-relaxed">Share receipts instantly via WhatsApp, email, or direct links.</p>
              </div>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              className="feature-card-3d card-3d-glow"
              variants={itemVariants}
            >
              <div className="feature-card-inner">
                <div className="feature-icon mx-auto mb-6 glow-bloom">
                  <svg className="w-8 h-8 text-fuchsia-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:gradient-text-vibrant transition-all">Secure Storage</h3>
                <p className="text-blue-100/70 leading-relaxed">All receipts are securely stored and accessible anytime, anywhere.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* How to Generate Receipts Section - Huly.io Inspired Timeline */}
      <div className="py-24 section-radial section-particles relative overflow-hidden noise-overlay">
        {/* Background elements */}
        <div className="absolute top-0 left-1/2 w-[800px] h-[400px] pointer-events-none">
          <div className="mesh-orb mesh-orb-purple w-full h-full opacity-30" />
        </div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[300px] pointer-events-none">
          <div className="mesh-orb mesh-orb-cyan w-full h-full opacity-20" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-vibrant heading-glow">
              How to Generate Receipts in 3 Simple Steps
            </h2>
            <p className="text-lg text-blue-100/70 max-w-2xl mx-auto">
              Get started with Receiptr in minutes
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-12 relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {/* Timeline connector line */}
            <div className="hidden md:block absolute top-24 left-[16.66%] right-[16.66%] h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 opacity-30" />

            {/* Step 1 */}
            <motion.div className="text-center relative" variants={itemVariants}>
              <motion.div
                className="step-number mx-auto mb-6"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                1
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-4">Sign Up</h3>
              <p className="text-blue-100/70 leading-relaxed px-4">
                Create your free account and set up your business profile with your logo and details.
              </p>
              {/* Decorative dot */}
              <motion.div
                className="absolute top-24 left-1/2 w-3 h-3 bg-blue-500 rounded-full -translate-x-1/2 hidden md:block"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>

            {/* Step 2 */}
            <motion.div className="text-center relative" variants={itemVariants}>
              <motion.div
                className="step-number mx-auto mb-6"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                2
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-4">Create Receipt</h3>
              <p className="text-blue-100/70 leading-relaxed px-4">
                Fill in the receipt details including items, prices, taxes, and customer information.
              </p>
              {/* Decorative dot */}
              <motion.div
                className="absolute top-24 left-1/2 w-3 h-3 bg-purple-500 rounded-full -translate-x-1/2 hidden md:block"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
            </motion.div>

            {/* Step 3 */}
            <motion.div className="text-center relative" variants={itemVariants}>
              <motion.div
                className="step-number mx-auto mb-6"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                3
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-4">Share & Store</h3>
              <p className="text-blue-100/70 leading-relaxed px-4">
                Generate your professional receipt and share it instantly or save it for future reference.
              </p>
              {/* Decorative dot */}
              <motion.div
                className="absolute top-24 left-1/2 w-3 h-3 bg-cyan-500 rounded-full -translate-x-1/2 hidden md:block"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Testimonials Section - Huly.io Inspired 3D Cards */}
      <div className="py-24 section-radial section-particles relative overflow-hidden noise-overlay">
        {/* Background elements */}
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] pointer-events-none">
          <div className="mesh-orb mesh-orb-pink w-full h-full" />
        </div>
        <div className="pulse-light pulse-light-1" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-vibrant heading-glow">
              What Our Users Say
            </h2>
            <p className="text-lg text-blue-100/70 max-w-2xl mx-auto">
              Join thousands of satisfied businesses
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {/* Testimonial 1 */}
            <motion.div
              className="testimonial-card-3d"
              variants={itemVariants}
            >
              <div className="testimonial-inner">
                {/* Quote mark */}
                <div className="quote-mark absolute top-4 right-6 text-glow">&quot;</div>

                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-full flex items-center justify-center avatar-glow glow-bloom">
                    <span className="text-white font-bold text-lg">JD</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-white text-lg">John Doe</h4>
                    <p className="text-blue-100/60 text-sm">Freelance Designer</p>
                  </div>
                </div>

                {/* Star rating */}
                <div className="star-rating mb-4">
                  <svg viewBox="0 0 24 24"><defs><linearGradient id="starGradient1"><stop offset="0%" stopColor="#fbbf24" /><stop offset="100%" stopColor="#f59e0b" /></linearGradient></defs><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                </div>

                <p className="text-blue-100/80 italic leading-relaxed">
                  &quot;Receiptr has transformed how I handle my invoices. Professional receipts in seconds!&quot;
                </p>
              </div>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div
              className="testimonial-card-3d"
              variants={itemVariants}
            >
              <div className="testimonial-inner">
                {/* Quote mark */}
                <div className="quote-mark absolute top-4 right-6 text-glow">&quot;</div>

                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-violet-500 rounded-full flex items-center justify-center avatar-glow glow-bloom">
                    <span className="text-white font-bold text-lg">SM</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-white text-lg">Sarah Miller</h4>
                    <p className="text-blue-100/60 text-sm">Small Business Owner</p>
                  </div>
                </div>

                {/* Star rating */}
                <div className="star-rating mb-4">
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                </div>

                <p className="text-blue-100/80 italic leading-relaxed">
                  &quot;Easy to use and my clients love the professional look. Highly recommended!&quot;
                </p>
              </div>
            </motion.div>

            {/* Testimonial 3 */}
            <motion.div
              className="testimonial-card-3d"
              variants={itemVariants}
            >
              <div className="testimonial-inner">
                {/* Quote mark */}
                <div className="quote-mark absolute top-4 right-6 text-glow">&quot;</div>

                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-fuchsia-500 to-rose-500 rounded-full flex items-center justify-center avatar-glow glow-bloom">
                    <span className="text-white font-bold text-lg">RB</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-white text-lg">Robert Brown</h4>
                    <p className="text-blue-100/60 text-sm">Consultant</p>
                  </div>
                </div>

                {/* Star rating */}
                <div className="star-rating mb-4">
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  <svg viewBox="0 0 24 24"><path fill="url(#starGradient1)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                </div>

                <p className="text-blue-100/80 italic leading-relaxed">
                  &quot;Secure storage and instant sharing make Receiptr indispensable for my workflow.&quot;
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* FAQ Section - Huly.io Inspired Accordion */}
      <motion.div
        variants={itemVariants}
        className="py-24 section-radial section-particles relative overflow-hidden noise-overlay"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Background elements */}
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] pointer-events-none">
          <div className="mesh-orb mesh-orb-cyan w-full h-full opacity-30" />
        </div>
        <div className="pulse-light pulse-light-1" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text-vibrant heading-glow">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-blue-100/70">
              Everything you need to know about Receiptr
            </p>
          </div>

          <div className="space-y-4">
            {/* FAQ Item 1 */}
            <motion.div
              className={`faq-item ${openFaq === 1 ? 'active' : ''}`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <h3 className="text-xl font-semibold text-white pr-4">Is Receiptr free to use?</h3>
                <motion.div
                  className="faq-icon w-8 h-8 flex-shrink-0 border-2 border-blue-400/50 rounded-full flex items-center justify-center"
                  animate={{ rotate: openFaq === 1 ? 45 : 0 }}
                >
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
                  </svg>
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openFaq === 1 ? 'auto' : 0,
                  opacity: openFaq === 1 ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-blue-100/70 leading-relaxed">
                  Yes, Receiptr offers a free plan that allows you to create up to 50 receipts per month. Premium plans are available for higher usage with additional features like custom branding and priority support.
                </p>
              </motion.div>
            </motion.div>

            {/* FAQ Item 2 */}
            <motion.div
              className={`faq-item ${openFaq === 2 ? 'active' : ''}`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <h3 className="text-xl font-semibold text-white pr-4">Can I customize my receipts?</h3>
                <motion.div
                  className="faq-icon w-8 h-8 flex-shrink-0 border-2 border-blue-400/50 rounded-full flex items-center justify-center"
                  animate={{ rotate: openFaq === 2 ? 45 : 0 }}
                >
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
                  </svg>
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openFaq === 2 ? 'auto' : 0,
                  opacity: openFaq === 2 ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-blue-100/70 leading-relaxed">
                  Absolutely! You can add your business logo, customize colors, include your terms and conditions, and personalize the receipt template to match your brand identity.
                </p>
              </motion.div>
            </motion.div>

            {/* FAQ Item 3 */}
            <motion.div
              className={`faq-item ${openFaq === 3 ? 'active' : ''}`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <h3 className="text-xl font-semibold text-white pr-4">How secure are my receipts?</h3>
                <motion.div
                  className="faq-icon w-8 h-8 flex-shrink-0 border-2 border-blue-400/50 rounded-full flex items-center justify-center"
                  animate={{ rotate: openFaq === 3 ? 45 : 0 }}
                >
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
                  </svg>
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openFaq === 3 ? 'auto' : 0,
                  opacity: openFaq === 3 ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-blue-100/70 leading-relaxed">
                  All receipts are stored securely using industry-standard encryption. Your data is protected and only accessible by you with your secure login credentials.
                </p>
              </motion.div>
            </motion.div>

            {/* FAQ Item 4 */}
            <motion.div
              className={`faq-item ${openFaq === 4 ? 'active' : ''}`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === 4 ? null : 4)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <h3 className="text-xl font-semibold text-white pr-4">Can I share receipts with my clients?</h3>
                <motion.div
                  className="faq-icon w-8 h-8 flex-shrink-0 border-2 border-blue-400/50 rounded-full flex items-center justify-center"
                  animate={{ rotate: openFaq === 4 ? 45 : 0 }}
                >
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
                  </svg>
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openFaq === 4 ? 'auto' : 0,
                  opacity: openFaq === 4 ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-blue-100/70 leading-relaxed">
                  Yes! You can share receipts via email, WhatsApp, print it, or generate a direct link that your clients can access anytime for easy record keeping.
                </p>
              </motion.div>
            </motion.div>

            {/* FAQ Item 5 */}
            <motion.div
              className={`faq-item ${openFaq === 5 ? 'active' : ''}`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === 5 ? null : 5)}
                className="w-full p-6 flex items-center justify-between text-left"
              >
                <h3 className="text-xl font-semibold text-white pr-4">What formats are receipts available in?</h3>
                <motion.div
                  className="faq-icon w-8 h-8 flex-shrink-0 border-2 border-blue-400/50 rounded-full flex items-center justify-center"
                  animate={{ rotate: openFaq === 5 ? 45 : 0 }}
                >
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m6-6H6" />
                  </svg>
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openFaq === 5 ? 'auto' : 0,
                  opacity: openFaq === 5 ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-blue-100/70 leading-relaxed">
                  Receipts can be downloaded as PDF files or shared digitally. All formats maintain professional quality and include all necessary transaction details.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>


      {/* CTA Section - Futuristic Design */}
      <div className="relative py-24 section-darker overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 blur-[120px] rounded-full cta-gradient-orb" />
        </div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] opacity-15 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 blur-[100px] rounded-full cta-gradient-orb" style={{ animationDelay: '4s' }} />
        </div>

        {/* Geometric decorations */}
        <motion.div
          className="absolute top-20 left-20 w-20 h-20 border border-blue-500/20 rounded-lg rotate-12 hidden lg:block"
          animate={{ rotate: [12, 24, 12] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-16 h-16 border border-purple-500/20 rounded-full hidden lg:block"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100/70 mb-10 max-w-xl mx-auto">
              Join thousands of businesses using Receiptr for their receipt management.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link
                href="/register"
                className="inline-block pulse-glow bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-xl text-lg font-bold hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105"
              >
                Create Your Account
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer - Futuristic Design */}
      <footer className="relative bg-gray-950 text-white py-16 footer-gradient-top">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Newsletter in footer */}
          <div className="mb-12 pb-12 border-b border-gray-800">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl font-bold gradient-text mb-3">Stay Updated</h3>
              <p className="text-blue-100/60 mb-6">Get the latest updates, tips, and features delivered to your inbox.</p>
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-500/20 border border-green-500/30 text-green-300 px-6 py-3 rounded-xl max-w-md mx-auto backdrop-blur-sm"
                >
                  <div className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-medium">Thanks for subscribing!</span>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="glow-input flex-1"
                    aria-label="Enter your email for newsletter subscription"
                  />
                  <motion.button
                    type="submit"
                    className="glow-button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Subscribe
                  </motion.button>
                </form>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-12">
            {/* Brand column */}
            <div className="md:col-span-1">
              <h3 className="text-2xl font-bold gradient-text mb-4">Receiptr</h3>
              <p className="text-blue-100/60 leading-relaxed">
                Professional digital receipt generation for modern businesses.
              </p>
            </div>

            {/* Product column */}
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-3 text-blue-100/60">
                <li>
                  <Link href="#features" className="hover:text-blue-400 transition-colors">Features</Link>
                </li>
                <li>
                  <span className="cursor-not-allowed opacity-50">Pricing</span>
                </li>
                <li>
                  <a href="https://marvellous-ogunleke.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                    Support
                  </a>
                </li>
              </ul>
            </div>

            {/* Company column */}
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-3 text-blue-100/60">
                <li>
                  <a href="https://marvellous-ogunleke.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <span className="cursor-not-allowed opacity-50">Blog</span>
                </li>
                <li>
                  <a href="https://marvellous-ogunleke.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect column */}
            <div>
              <h4 className="font-semibold text-white mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a
                  href="https://x.com/MarvellousAbio5"
                  className="social-glow text-blue-100/60"
                  title="Follow on X"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/marvellous_ogunleke"
                  className="social-glow text-blue-100/60"
                  title="Follow on Instagram"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M19.35,5.65A1.15,1.15 0 0,1 20.5,6.8A1.15,1.15 0 0,1 19.35,7.95A1.15,1.15 0 0,1 18.2,6.8A1.15,1.15 0 0,1 19.35,5.65Z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/marvellous-ogunleke2025"
                  className="social-glow text-blue-100/60"
                  title="Connect on LinkedIn"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Receiptr. Developed by <a href="https://marvellous-ogunleke.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:underline cursor-pointer">Marvellous Ogunleke</a>. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


