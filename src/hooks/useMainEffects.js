import { useEffect } from 'react';

export const useMainEffects = () => {
  useEffect(() => {
    // 1. Sticky Header on Scroll
    const handleScroll = () => {
      const header = document.querySelector('.to-be-sticky');
      if (header) {
        if (window.scrollY > 80) {
          header.classList.add('sticky');
        } else {
          header.classList.remove('sticky');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    // 2. Mobile Sidebar
    const sidebarOpener = document.querySelector('.ul-header-sidebar-opener');
    const sidebar = document.querySelector('.ul-sidebar');
    const sidebarCloser = document.querySelector('.ul-sidebar-closer');
    const ulMobileMenuContent = document.querySelector('.to-go-to-sidebar-in-mobile');
    const ulHeaderNavMobileWrapper = document.querySelector('.ul-sidebar-header-nav-wrapper');
    const ulHeaderNavOgWrapper = document.querySelector('.ul-header-nav-wrapper');

    const openSidebar = () => {
      sidebar?.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeSidebar = () => {
      sidebar?.classList.remove('active');
      document.body.style.overflow = '';
    };

    // Update menu position on resize
    const updateMenuPosition = () => {
      // Wait a bit to ensure DOM is ready
      setTimeout(() => {
        if (window.innerWidth < 992) {
          if (ulHeaderNavMobileWrapper && ulMobileMenuContent && ulMobileMenuContent.parentNode !== ulHeaderNavMobileWrapper) {
            ulHeaderNavMobileWrapper.appendChild(ulMobileMenuContent);
          }
        } else {
          if (ulHeaderNavOgWrapper && ulMobileMenuContent && ulMobileMenuContent.parentNode !== ulHeaderNavOgWrapper) {
            ulHeaderNavOgWrapper.appendChild(ulMobileMenuContent);
          }
        }
      }, 0);
    };

    // Initial setup - wait for React to render
    setTimeout(() => {
      updateMenuPosition();
    }, 100);
    
    window.addEventListener('resize', updateMenuPosition);

    sidebarOpener?.addEventListener('click', openSidebar);
    sidebarCloser?.addEventListener('click', closeSidebar);

    // Menu dropdown/submenu in mobile
    // Use event delegation on the document to handle clicks after menu is moved
    const handleSubmenuClick = (e) => {
      if (window.innerWidth >= 992) return; // Only on mobile
      
      const submenuItem = e.target.closest('.has-sub-menu');
      if (!submenuItem) return;
      
      const button = submenuItem.querySelector('a[role="button"]');
      if (button && (e.target === button || button.contains(e.target))) {
        e.preventDefault();
        submenuItem.classList.toggle('active');
      }
    };
    
    document.addEventListener('click', handleSubmenuClick);

    // 3. Search Modal
    const searchOpener = document.querySelector('.ul-header-search-opener');
    const searchWrapper = document.querySelector('.ul-search-form-wrapper');
    const searchCloser = document.querySelector('.ul-search-closer');

    const openSearch = () => searchWrapper?.classList.add('active');
    const closeSearch = () => searchWrapper?.classList.remove('active');

    searchOpener?.addEventListener('click', openSearch);
    searchCloser?.addEventListener('click', closeSearch);

    // 4. Close on ESC key
    const handleEscKey = (e) => {
      if (e.key === 'Escape') {
        closeSearch();
        closeSidebar();
      }
    };

    document.addEventListener('keydown', handleEscKey);

    // Footer copyright year
    const footerYear = document.getElementById('footer-copyright-year');
    if (footerYear) {
      footerYear.textContent = new Date().getFullYear();
    }

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateMenuPosition);
      sidebarOpener?.removeEventListener('click', openSidebar);
      sidebarCloser?.removeEventListener('click', closeSidebar);
      searchOpener?.removeEventListener('click', openSearch);
      searchCloser?.removeEventListener('click', closeSearch);
      document.removeEventListener('keydown', handleEscKey);
      document.removeEventListener('click', handleSubmenuClick);
    };
  }, []);
};

