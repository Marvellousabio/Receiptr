'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/" className="text-2xl font-bold gradient-text">
                Receiptr
              </Link>
            </motion.div>
          </div>

          <div className="flex items-center space-x-3">
            {status === 'loading' ? (
              <div className="animate-pulse bg-slate-700 h-8 w-20 rounded-full"></div>
            ) : session ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-blue-100/80 hover:text-white hover:bg-blue-500/10 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
                >
                  Dashboard
                </Link>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/create"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                  >
                    Create document
                  </Link>
                </motion.div>
                <Link
                  href="/general-settings"
                  className="text-blue-100/80 hover:text-white p-2 rounded-full hover:bg-blue-500/10 transition-all duration-300"
                >
                  <Cog6ToothIcon className="h-5 w-5" />
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-blue-100/80 hover:text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-500/10 transition-all duration-300"
                >
                  Sign In
                </Link>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/register"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 pulse-glow"
                  >
                    Get Started
                  </Link>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}