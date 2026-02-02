import { useEffect } from 'react';

export const useWowAnimation = () => {
  useEffect(() => {
    // Dynamically import WOW.js to handle UMD module
    import('wowjs').then((WOWModule) => {
      // Handle different export formats
      const WOW = WOWModule.default || WOWModule.WOW || WOWModule;
      const WOWConstructor = WOW.WOW || WOW.default || WOW;
      
      // Initialize WOW.js for scroll animations
      const wow = new WOWConstructor({
        boxClass: 'wow',
        animateClass: 'animate__animated',
        offset: 0,
        mobile: true,
        live: true,
        resetAnimation: true,
      });
      
      wow.init();
    }).catch((error) => {
      console.warn('Failed to load WOW.js:', error);
    });

    // No cleanup needed for WOW.js
  }, []);
};

