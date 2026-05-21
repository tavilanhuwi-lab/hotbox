"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SlideLayout({ children }: { children: React.ReactNode[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    if (currentIndex < children.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 relative">
      <div className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-8 md:p-12 mt-16 mb-24 transition-opacity duration-300">
        {children[currentIndex]}
      </div>
      
      {/* Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-lg z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Button 
            variant="outline" 
            onClick={prev} 
            disabled={currentIndex === 0}
            className="w-32"
          >
            <ChevronLeft className="mr-2 h-4 w-4" /> Өмнөх
          </Button>
          
          <span className="text-sm font-medium text-slate-500">
            {currentIndex + 1} / {children.length}
          </span>
          
          <Button 
            onClick={next} 
            disabled={currentIndex === children.length - 1}
            className="w-32"
          >
            Дараах <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
