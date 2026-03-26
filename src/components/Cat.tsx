import React from 'react';
import { motion } from 'motion/react';

interface CatProps {
  action: 'idle' | 'move' | 'meow' | 'sleep' | 'lookUp';
  onClick: () => void;
}

export const Cat: React.FC<CatProps> = ({ action, onClick }) => {
  return (
    <motion.div
      className="relative cursor-pointer select-none"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Detailed SVG Cat */}
      <motion.svg
        width="200"
        height="200"
        viewBox="0 0 200 200"
        animate={
          action === 'move' ? { x: [0, 15, -15, 10, -10, 0], y: [0, -5, 5, -3, 3, 0] } : 
          action === 'sleep' ? { y: [0, 3, 0], scale: [1, 0.97, 1] } :
          { y: [0, -8, 0] }
        }
        transition={
          action === 'move' ? { duration: 1.5, ease: "easeInOut" } : 
          action === 'sleep' ? { duration: 4, repeat: Infinity, ease: "easeInOut" } :
          { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }
      >
        {/* Shadow */}
        <ellipse cx="100" cy="180" rx="30" ry="8" fill="rgba(0,0,0,0.05)" />

        {/* Tail - Animated */}
        <motion.path
          d="M120 150 C 160 150, 170 100, 140 80"
          fill="none"
          stroke="#E5E7EB"
          strokeWidth="10"
          strokeLinecap="round"
          animate={{ 
            d: action === 'sleep' 
              ? "M120 150 C 140 160, 150 150, 130 140" 
              : ["M120 150 C 160 150, 170 100, 140 80", "M120 150 C 170 140, 180 90, 150 70", "M120 150 C 160 150, 170 100, 140 80"] 
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Body - Narrowed by half */}
        <path 
          d="M77 175 Q 100 190 123 175 Q 130 130 123 100 Q 100 85 77 100 Q 70 130 77 175" 
          fill="#FFFFFF" 
          stroke="#F3F4F6" 
          strokeWidth="2" 
        />
        
        {/* Paws */}
        <circle cx="85" cy="178" r="8" fill="#FFFFFF" stroke="#F3F4F6" strokeWidth="1" />
        <circle cx="115" cy="178" r="8" fill="#FFFFFF" stroke="#F3F4F6" strokeWidth="1" />

        {/* Head Group */}
        <motion.g
          animate={
            action === 'meow' ? { y: -8, scale: 1.05 } : 
            action === 'lookUp' ? { y: -15, rotate: -5 } :
            action === 'sleep' ? { y: 5 } : {}
          }
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* Ears - Smaller and more proportional */}
          <g>
            <path d="M75 60 L65 35 L95 55 Z" fill="#FFFFFF" stroke="#F3F4F6" strokeWidth="2" />
            <path d="M78 55 L72 42 L90 52 Z" fill="#FEE2E2" /> {/* Inner ear */}
            
            <path d="M125 60 L135 35 L105 55 Z" fill="#FFFFFF" stroke="#F3F4F6" strokeWidth="2" />
            <path d="M122 55 L128 42 L110 52 Z" fill="#FEE2E2" /> {/* Inner ear */}
          </g>

          {/* Face Shape - Slightly more compact and round */}
          <path 
            d="M65 85 Q 100 110 135 85 Q 140 60 100 50 Q 60 60 65 85" 
            fill="#FFFFFF" 
            stroke="#F3F4F6" 
            strokeWidth="2" 
          />
          
          {/* Eyes */}
          {action === 'sleep' ? (
            <g opacity="0.6">
              <path d="M80 75 Q 85 80 90 75" fill="none" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" />
              <path d="M110 75 Q 115 80 120 75" fill="none" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              {/* Left Eye */}
              <circle cx="85" cy="75" r="7" fill="white" stroke="#E5E7EB" strokeWidth="1" />
              <motion.circle 
                cx="85" cy="75" r="4.5" fill="#1F2937" 
                animate={action === 'lookUp' ? { y: -1.5 } : { y: 0 }}
              />
              <circle cx="83.5" cy="73.5" r="1.5" fill="white" />
              
              {/* Right Eye */}
              <circle cx="115" cy="75" r="7" fill="white" stroke="#E5E7EB" strokeWidth="1" />
              <motion.circle 
                cx="115" cy="75" r="4.5" fill="#1F2937" 
                animate={action === 'lookUp' ? { y: -1.5 } : { y: 0 }}
              />
              <circle cx="113.5" cy="73.5" r="1.5" fill="white" />
            </g>
          )}
          
          {/* Nose */}
          <path d="M98 84 L102 84 L100 86 Z" fill="#F87171" />
          
          {/* Mouth */}
          <path d="M94 90 Q 97 93 100 90 Q 103 93 106 90" fill="none" stroke="#4B5563" strokeWidth="1.2" strokeLinecap="round" />
          
          {/* Blush */}
          <circle cx="75" cy="88" r="4" fill="#FEE2E2" opacity="0.6" />
          <circle cx="125" cy="88" r="4" fill="#FEE2E2" opacity="0.6" />

          {/* Whiskers */}
          <g stroke="#D1D5DB" strokeWidth="1.2" strokeLinecap="round">
            <line x1="60" y1="82" x2="45" y2="79" />
            <line x1="60" y1="87" x2="45" y2="87" />
            <line x1="140" y1="82" x2="155" y2="79" />
            <line x1="140" y1="87" x2="155" y2="87" />
          </g>
        </motion.g>
      </motion.svg>
    </motion.div>
  );
};
