import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from '../pages/Home';

describe('Home page', () => {
  it('shows the hero title and mission statement', () => {
    render(<MemoryRouter><Home /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: /designing interactive worlds/i })).toBeInTheDocument();
    expect(screen.getByText(/mission statement/i)).toBeInTheDocument();
  });

  it('has buttons linking to About and Projects', () => {
    render(<MemoryRouter><Home /></MemoryRouter>);
    expect(screen.getByRole('link', { name: /learn more about me/i })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: /view projects/i })).toHaveAttribute('href', '/projects');
  });
});
