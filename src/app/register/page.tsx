'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Register() {
    const [step, setStep] = useState(1);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [businessName, setBusinessName] = useState('');
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [website, setWebsite] = useState('');
    const [logoUrl, setLogoUrl] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    // Basic validation for step 1
    if (!name || !email || !password) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    setLoading(false);
    setStep(2);
  };

  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password, businessName, address, phone, website, logoUrl }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Registration failed');
        setLoading(false);
        return;
      }

      // Auto-login after successful registration
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Registration successful, but login failed. Please try logging in manually.');
      } else {
        router.push('/dashboard');
      }
    } catch (_error) {
      void _error;
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSkipBusinessDetails = () => {
    setBusinessName('');
    setAddress('');
    setPhone('');
    setWebsite('');
    setLogoUrl('');
    handleStep2Submit({ preventDefault: () => {} } as React.FormEvent);
  };

  return (
    <div className="min-h-screen bg-neutral-900">
      <Navbar />

      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          {/* Centered Card with Soft Shadow - Notion-style */}
          <div className="bg-neutral-800 rounded-lg shadow-xl border border-neutral-700 p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-white">
                {step === 1 ? 'Create an account' : 'Add business details'}
              </h2>
              <p className="mt-2 text-neutral-400 text-sm">
                {step === 1 ? (
                  <>
                    Already have an account?{' '}
                    <Link
                      href="/login"
                      className="font-medium text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Sign in
                    </Link>
                  </>
                ) : (
                  'Optional - skip this step if you prefer'
                )}
              </p>
            </div>

            <form className="space-y-5" onSubmit={step === 1 ? handleStep1Submit : handleStep2Submit}>
              {error && (
                <div className="bg-red-900/30 border border-red-800 text-red-400 px-4 py-3 rounded-md text-sm">
                  {error}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-1.5">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent text-white placeholder-neutral-400 text-sm"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent text-white placeholder-neutral-400 text-sm"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-neutral-300 mb-1.5">
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      required
                      className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent text-white placeholder-neutral-400 text-sm"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                    />
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-neutral-300 mb-1.5">
                      Confirm password
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      required
                      className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent text-white placeholder-neutral-400 text-sm"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  {/* Business Name - Full Width */}
                  <div>
                    <label htmlFor="businessName" className="block text-sm font-medium text-neutral-300 mb-1.5">
                      Business name
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      autoComplete="organization"
                      className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent text-white placeholder-neutral-400 text-sm"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Your Business Name"
                    />
                  </div>

                  {/* Business Address - Full Width */}
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-neutral-300 mb-1.5">
                      Business address
                    </label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      autoComplete="address-line1"
                      className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent text-white placeholder-neutral-400 text-sm"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="123 Business St, City"
                    />
                  </div>

                  {/* Phone and Website - Side by Side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-neutral-300 mb-1.5">
                        Business phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent text-white placeholder-neutral-400 text-sm"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 234 567 8900"
                      />
                    </div>

                    <div>
                      <label htmlFor="website" className="block text-sm font-medium text-neutral-300 mb-1.5">
                        Website
                      </label>
                      <input
                        id="website"
                        name="website"
                        type="url"
                        autoComplete="url"
                        className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent text-white placeholder-neutral-400 text-sm"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://yourwebsite.com"
                      />
                    </div>
                  </div>

                  {/* Logo URL - Full Width */}
                  <div>
                    <label htmlFor="logoUrl" className="block text-sm font-medium text-neutral-300 mb-1.5">
                      Logo URL
                    </label>
                    <input
                      id="logoUrl"
                      name="logoUrl"
                      type="url"
                      autoComplete="url"
                      className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent text-white placeholder-neutral-400 text-sm"
                      value={logoUrl}
                      onChange={(e) => setLogoUrl(e.target.value)}
                      placeholder="https://example.com/logo.png"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {step === 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    disabled={loading}
                    className="w-full px-4 py-2.5 rounded-md font-medium transition-all duration-200 border border-neutral-600 text-neutral-300 hover:bg-neutral-700 focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    ← Back
                  </button>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-4 py-2.5 rounded-md font-medium transition-all duration-200 bg-white text-neutral-900 hover:bg-neutral-100 focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {loading ? (step === 1 ? 'Processing...' : 'Creating...') : (step === 1 ? 'Continue' : 'Create account')}
                </button>

                {step === 2 && (
                  <button
                    type="button"
                    onClick={handleSkipBusinessDetails}
                    disabled={loading}
                    className="w-full px-4 py-2.5 rounded-md font-medium transition-all duration-200 border border-neutral-600 text-neutral-400 hover:bg-neutral-700 hover:text-neutral-300 focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    Skip
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
