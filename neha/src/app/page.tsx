'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Home: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <h1 className="text-4xl font-bold mb-6">Welcome to My Website. I am software developer.</h1>
      <Image
        src="/profile.jpg"
        alt="Profile"
        width={300}
        height={300}
        className="rounded-lg shadow-lg mb-6"
      />
      <nav className="space-x-4">
        <Link href="/about" className="text-blue-500 hover:underline">About</Link>
        <Link href="/contact" className="text-blue-500 hover:underline">Contact</Link>
      </nav>
    </main>
  );
};

export default Home;
