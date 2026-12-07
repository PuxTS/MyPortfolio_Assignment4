import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Layout from '../components/Layout';

const renderLayout = () => render(<MemoryRouter><Layout /></MemoryRouter>);

describe('Layout (navigation bar)', () => {
  it('renders all main navigation links', () => {
    renderLayout();
    for (const name of ['Home', 'About', 'Projects', 'Education', 'Services', 'Contact']) {
      expect(screen.getByRole('link', { name })).toBeInTheDocument();
    }
  });

  it('shows Sign In and Sign Up when logged out', () => {
    renderLayout();
    expect(screen.getByRole('link', { name: 'Sign In' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Sign Up' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Admin' })).not.toBeInTheDocument();
  });

  it('shows Admin link and Sign Out for an admin user', () => {
    localStorage.setItem('portfolio_user', JSON.stringify({ name: 'Robert', role: 'admin' }));
    renderLayout();
    expect(screen.getByRole('link', { name: 'Admin' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign out \(robert\)/i })).toBeInTheDocument();
  });
});
