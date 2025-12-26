"use client";
import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const siteName = "Smart School System";
  const [showModal, setShowModal] = useState(false);

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <h1 className="text-xl font-semibold">{siteName}</h1>

        <ul className="hidden md:flex gap-6 font-medium">
          <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
          <li><Link href="/contact" className="hover:text-blue-600">Contact Us</Link></li>
          <li><Link href="/enroll" className="hover:text-blue-600">Enroll Now</Link></li>
        </ul>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-1 border border-blue-600 rounded text-blue-600 hover:bg-blue-600 hover:text-white"
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-24 bg-blue-400 text-white">
        <h2 className="text-4xl font-bold mb-2">Welcome</h2>
        <p className="mb-4">
          Your webpage is ready to be set up. If you are the admin, click Start to configure the website.
        </p>
        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-2 rounded border border-white text-white hover:bg-white hover:text-blue-500"
        >
          Get Started
        </button>
      </section>

      {/* Modal Login */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded-xl w-[350px] animate-fadeIn">
            <div className="flex justify-center mb-3">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
                <i className="bi bi-person-fill text-white text-3xl"></i>
              </div>
            </div>

            {/* This will later submit to PHP / API route */}
            <form method="POST" action="/api/login">
              <label className="block mb-1 font-medium">Email</label>
              <input className="w-full mb-3 p-2 border rounded" type="email" name="email" required />

              <label className="block mb-1 font-medium">Password</label>
              <input className="w-full mb-4 p-2 border rounded" type="password" name="password" required />

              <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                Login
              </button>
            </form>

            <button
              onClick={() => setShowModal(false)}
              className="mt-3 text-sm text-gray-500 hover:underline w-full text-center"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
