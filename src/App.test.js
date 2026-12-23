import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the header, plans and footer', () => {
  render(<App />);
  expect(screen.getByText('Get Started')).toBeInTheDocument();
  expect(screen.getAllByText('Select')).toHaveLength(3);
  expect(screen.getByText('Privacy Policy')).toBeInTheDocument();
});
