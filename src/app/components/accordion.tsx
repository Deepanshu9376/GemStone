// components/Accordion.tsx
"use client"; // This directive marks this component as a Client Component

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react'; // Using ChevronDown for the arrow

// Define the types for the Accordion component's props
interface AccordionProps {
  title: string;
  content: string | React.ReactNode; // Content can be a string or any React node
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  // State to manage the open/closed status of the accordion
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Function to toggle the accordion's open state
  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border border-gray-200 rounded-md overflow-hidden shadow-sm">
      {/* Button that acts as the accordion header */}
      <button
        className="flex justify-between items-center w-full p-4 text-left bg-red-100 hover:bg-red-200 focus:outline-none transition-colors duration-300"
        onClick={toggleAccordion}
        aria-expanded={isOpen} // ARIA attribute for accessibility
      >
        <h3 className="text-lg font-medium text-gray-800">{title}</h3>
        {/* Chevron icon that rotates based on the accordion's state */}
        <ChevronDown
          className={`h-6 w-6 text-red-600 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {/* Content area that expands/collapses */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="p-4 bg-white text-muted-foreground">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordion;
