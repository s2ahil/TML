"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);



  return (
    <>
    

      {/* Main Content */}
      <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 pt-20 font-sans dark:bg-black">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Thank Me Later
        </h1>
        <p className="mt-3 text-gray-500 dark:text-gray-400">
          Your academic companion.
        </p>

        <Image
          src="/assests/images/catThumbsUp.jpg"
          alt="Cat giving thumbs up"
          width={300}
          height={300}
          className="rounded-lg"
        />
      </main>
    </>
  );
}
