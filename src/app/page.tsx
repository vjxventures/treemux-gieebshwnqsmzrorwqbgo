"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  const [clicks, setClicks] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        handleClick();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [clicks]);

  const handleClick = () => {
    setClicks(clicks + 1);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const messages = [
    "Hello World",
    "Bonjour le Monde",
    "Hola Mundo",
    "Ciao Mondo",
    "Hallo Welt",
    "こんにちは世界",
    "你好世界",
    "안녕하세요 세계",
  ];

  const currentMessage = messages[clicks % messages.length];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 dark:from-gray-950 dark:via-purple-950 dark:to-violet-950 p-4">
      <div
        className={`text-center space-y-8 transition-all duration-500 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="space-y-4">
          <h1
            className={`text-7xl md:text-8xl font-bold bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 dark:from-purple-400 dark:via-fuchsia-400 dark:to-pink-400 bg-clip-text text-transparent transition-transform duration-500 ${
              isAnimating ? "scale-110" : "scale-100"
            }`}
          >
            {currentMessage}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Click the button or press Space/Enter to greet the world in different languages
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <Button
            onClick={handleClick}
            size="lg"
            className="text-lg px-8 py-6 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Say Hello
          </Button>

          <Card className="p-6 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border-purple-200 dark:border-purple-800">
            <div className="text-center space-y-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Greetings sent
              </p>
              <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">
                {clicks}
              </p>
            </div>
          </Card>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-8 max-w-lg">
          {messages.map((msg, idx) => (
            <span
              key={idx}
              className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                idx === clicks % messages.length
                  ? "bg-purple-600 text-white scale-110"
                  : "bg-white/50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-400"
              }`}
            >
              {msg}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
