import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Everest Climb Game', () => {
  render(<App />);
  const titleElement = screen.getByText(/Everest Climb Game/i);
  expect(titleElement).toBeInTheDocument();
});
