import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders the application', () => {
  const { getByText } = render(<App />);
  const renderedContent = getByText('Assignment ZestIOT');
  expect(renderedContent).toBeInTheDocument();
});
