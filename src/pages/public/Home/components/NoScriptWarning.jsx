import React from 'react';

export const NoScriptWarning = () => (
  <noscript>
    <style>{`#__bundler_loading { display: none; }`}</style>
    <div className="noscript-warning">
      This page requires JavaScript to display.
    </div>
  </noscript>
);
