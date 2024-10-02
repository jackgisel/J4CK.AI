"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Component() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement waitlist signup logic
    console.log("Signed up:", email);
    setEmail("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-4">
      <div className="text-center mb-8">
        <h1 className="text-6xl md:text-8xl font-bold mb-4 relative">
          <span className="inline-block transform hover:scale-110 transition-transform duration-300">
            <span className="text-stroke text-stroke-blue">J4</span>
            <span className="text-stroke text-stroke-yellow">CK</span>
            <span className="text-stroke text-stroke-green">.AI</span>
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">
          The future of AI is coming. Are you ready?
        </p>
      </div>

      <div className="w-full max-w-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Button
            type="submit"
            className="w-full bg-black text-white font-bold py-2 px-4 rounded-lg hover:opacity-90 transition duration-300 border-gradient"
          >
            Join the Waitlist
          </Button>
        </form>
      </div>

      <footer className="mt-16 text-center text-gray-500">
        <p>&copy; 2024 JackPack Labs, LLC. All rights reserved.</p>
      </footer>
    </div>
  );
}
