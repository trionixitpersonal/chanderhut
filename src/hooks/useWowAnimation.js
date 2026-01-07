import { useEffect } from 'react';
import WOW from 'wowjs';

export const useWowAnimation = () => {
  useEffect(() => {
    // Initialize WOW.js for scroll animations
    const wow = new WOW.WOW({
      boxClass: 'wow',
      animateClass: 'animate__animated',
      offset: 0,
      mobile: true,
      live: true,
      resetAnimation: true,
    });
    
    wow.init();

    // No cleanup needed for WOW.js
  }, []);
};

