'use client';
import React from 'react';
import Link from 'next/link';

const About: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <h1 className="text-3xl font-semibold mb-4">About Us</h1>
      <p className="mb-4">I am an AI developer with a passion for building intelligent systems 
        that can learn, adapt, and solve real-world problems.</p>
      <Link href="/" className="text-blue-500 hover:underline"></Link>
    </main>
  );
};

export default About;
