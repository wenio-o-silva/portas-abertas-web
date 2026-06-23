import React from 'react';

export const LoadingIndicator = ({ status = 'Unpacking...' }) => (
  <div id="__bundler_loading" className="bundler-loading">
    {status}
  </div>
);
