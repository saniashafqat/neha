'use client';
import React from 'react';
import Link from 'next/link';

const Contact: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <h1 className="text-3xl font-semibold mb-4">Contact Us</h1>
      <p className="mb-4">Email:saniashafqat49@gmail.com</p>
      <Link href="/" className="text-blue-500 hover:underline">0316-3949678</Link>
    </main>
  );
};

export default Contact;
