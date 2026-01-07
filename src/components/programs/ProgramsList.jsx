import { useEffect, useRef } from 'react';
import ProgramCard from './ProgramCard';

const ProgramsList = () => {
  const rowRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // #region agent log
    if (rowRef.current && containerRef.current) {
      const rowEl = rowRef.current;
      const containerEl = containerRef.current;
      const windowWidth = window.innerWidth;
      const computedRowStyle = window.getComputedStyle(rowEl);
      const computedContainerStyle = window.getComputedStyle(containerEl);

      // Check Bootstrap breakpoints (Bootstrap 5 uses 576, 768, 992, 1200, 1400)
      const isSm = windowWidth >= 576;
      const isMd = windowWidth >= 768;
      const isLg = windowWidth >= 992;
      const isXl = windowWidth >= 1200;

      // Check if row-cols classes are present
      const hasRowCols1 = rowEl.classList.contains('row-cols-1');
      const hasRowColsSm2 = rowEl.classList.contains('row-cols-sm-2');
      const hasRowColsMd3 = rowEl.classList.contains('row-cols-md-3');
      const hasRowColsLg3 = rowEl.classList.contains('row-cols-lg-3');

      // Get all column elements
      const cols = Array.from(rowEl.children);
      const colStyles = cols.map((col, idx) => {
        const style = window.getComputedStyle(col);
        return {
          index: idx,
          width: col.offsetWidth,
          flexBasis: style.flexBasis,
          flexGrow: style.flexGrow,
          flexShrink: style.flexShrink,
          maxWidth: style.maxWidth,
          classes: col.className
        };
      });

      fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: 'ProgramsList.jsx:15',
          message: 'Grid layout debug - initial render',
          data: {
            windowWidth,
            breakpoints: { isSm, isMd, isLg, isXl },
            rowClasses: rowEl.className,
            hasRowCols1,
            hasRowColsSm2,
            hasRowColsMd3,
            hasRowColsLg3,
            containerWidth: containerEl.offsetWidth,
            rowWidth: rowEl.offsetWidth,
            rowDisplay: computedRowStyle.display,
            rowFlexDirection: computedRowStyle.flexDirection,
            rowFlexWrap: computedRowStyle.flexWrap,
            rowGap: computedRowStyle.gap,
            containerMaxWidth: computedContainerStyle.maxWidth,
            containerPadding: computedContainerStyle.padding,
            colCount: cols.length,
            colStyles
          },
          timestamp: Date.now(),
          sessionId: 'debug-session',
          runId: 'run1',
          hypothesisId: 'A'
        })
      }).catch(() => { });

      // Hypothesis B: Check if Bootstrap CSS is loaded
      const bootstrapTest = document.createElement('div');
      bootstrapTest.className = 'row';
      document.body.appendChild(bootstrapTest);
      const bootstrapRowStyle = window.getComputedStyle(bootstrapTest);
      document.body.removeChild(bootstrapTest);

      fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: 'ProgramsList.jsx:60',
          message: 'Bootstrap CSS detection',
          data: {
            bootstrapRowDisplay: bootstrapRowStyle.display,
            bootstrapRowFlexDirection: bootstrapRowStyle.flexDirection,
            bootstrapRowMarginLeft: bootstrapRowStyle.marginLeft,
            bootstrapRowMarginRight: bootstrapRowStyle.marginRight
          },
          timestamp: Date.now(),
          sessionId: 'debug-session',
          runId: 'run1',
          hypothesisId: 'B'
        })
      }).catch(() => { });

      // Hypothesis C: Check CSS specificity conflicts
      const firstCol = cols[0];
      if (firstCol) {
        const firstColStyle = window.getComputedStyle(firstCol);
        const allStyles = [];
        for (let i = 0; i < document.styleSheets.length; i++) {
          try {
            const sheet = document.styleSheets[i];
            if (sheet.cssRules) {
              for (let j = 0; j < sheet.cssRules.length; j++) {
                const rule = sheet.cssRules[j];
                if (rule.selectorText && (rule.selectorText.includes('.col') || rule.selectorText.includes('.row-cols'))) {
                  allStyles.push({
                    selector: rule.selectorText,
                    cssText: rule.cssText.substring(0, 100)
                  });
                }
              }
            }
          } catch {
            // Cross-origin stylesheets may throw
          }
        }

        fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            location: 'ProgramsList.jsx:90',
            message: 'CSS specificity check',
            data: {
              firstColWidth: firstCol.offsetWidth,
              firstColFlexBasis: firstColStyle.flexBasis,
              firstColMaxWidth: firstColStyle.maxWidth,
              firstColMinWidth: firstColStyle.minWidth,
              relevantStyles: allStyles.slice(0, 10) // First 10 matching rules
            },
            timestamp: Date.now(),
            sessionId: 'debug-session',
            runId: 'run1',
            hypothesisId: 'C'
          })
        }).catch(() => { });
      }

      // Post-fix verification - check responsive layout
      setTimeout(() => {
        const rowEl = rowRef.current;
        if (rowEl) {
          const computedRowStyle = window.getComputedStyle(rowEl);
          const cols = Array.from(rowEl.children);
          const windowWidth = window.innerWidth;

          // Check each column's computed styles
          const colDetails = cols.map((col, idx) => {
            const style = window.getComputedStyle(col);
            return {
              index: idx,
              width: col.offsetWidth,
              flexBasis: style.flexBasis,
              flexGrow: style.flexGrow,
              flexShrink: style.flexShrink,
              maxWidth: style.maxWidth,
              minWidth: style.minWidth,
              classes: col.className
            };
          });

          // Calculate actual columns per row
          const firstColWidth = cols[0]?.offsetWidth || 0;
          const rowWidth = rowEl.offsetWidth;
          const actualColsPerRow = firstColWidth > 0 ? Math.floor(rowWidth / firstColWidth) : 0;

          // Expected based on breakpoints
          let expectedColsPerRow = 1;
          if (windowWidth >= 768) expectedColsPerRow = 3; // md and up
          else if (windowWidth >= 576) expectedColsPerRow = 2; // sm and up

          fetch('http://127.0.0.1:7242/ingest/6e123f96-d20d-4728-bb18-c76d4c1c5651', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              location: 'ProgramsList.jsx:150',
              message: 'Responsive layout verification after ProgramCard refactor',
              data: {
                windowWidth,
                breakpoint: windowWidth >= 768 ? 'md+' : windowWidth >= 576 ? 'sm' : 'xs',
                rowDisplay: computedRowStyle.display,
                rowFlexWrap: computedRowStyle.flexWrap,
                rowFlexDirection: computedRowStyle.flexDirection,
                rowWidth,
                colCount: cols.length,
                expectedColsPerRow,
                actualColsPerRow,
                firstColWidth,
                colDetails: colDetails.slice(0, 6) // First 6 columns
              },
              timestamp: Date.now(),
              sessionId: 'debug-session',
              runId: 'post-refactor',
              hypothesisId: 'RESPONSIVE'
            })
          }).catch(() => { });
        }
      }, 100);
    }
    // #endregion agent log
  }, []);
  const programs = [
    {
      id: 1,
      image: '/assets/img/service-1.jpg',
      title: 'Fund Raised & Donation',
      description: 'Professional Detailed Residential Cleaning, Ensuring Spotless Homes And Healthy Living Spaces.',
    },
    {
      id: 2,
      image: '/assets/img/service-2.jpg',
      title: 'Medical Treatment Help',
      description: 'Professional Detailed Residential Cleaning, Ensuring Spotless Homes And Healthy Living Spaces.',
    },
    {
      id: 3,
      image: '/assets/img/service-3.jpg',
      title: 'Child Medical Research',
      description: 'Professional Detailed Residential Cleaning, Ensuring Spotless Homes And Healthy Living Spaces.',
    },
    {
      id: 4,
      image: '/assets/img/service-4.jpg',
      title: 'Development Programs',
      description: 'Professional Detailed Residential Cleaning, Ensuring Spotless Homes And Healthy Living Spaces.',
    },
    {
      id: 5,
      image: '/assets/img/service-1.jpg',
      title: 'Fund Raised & Donation',
      description: 'Professional Detailed Residential Cleaning, Ensuring Spotless Homes And Healthy Living Spaces.',
    },
    {
      id: 6,
      image: '/assets/img/service-2.jpg',
      title: 'Medical Treatment Help',
      description: 'Professional Detailed Residential Cleaning, Ensuring Spotless Homes And Healthy Living Spaces.',
    },
  ];

  return (
    <section className="ul-section-spacing overflow-hidden">
      <div className="ul-container" ref={containerRef}>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-3 ul-bs-row" ref={rowRef}>
          {programs.map((program) => (
            <ProgramCard
              key={program.id}
              id={program.id}
              image={program.image}
              title={program.title}
              description={program.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsList;
