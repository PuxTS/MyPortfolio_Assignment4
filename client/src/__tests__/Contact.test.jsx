import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from '../pages/Contact';

describe('Contact form', () => {
  it('shows validation errors when submitted empty', async () => {
    render(<Contact />);
    await userEvent.click(screen.getByRole('button', { name: /submit/i }));
    expect(await screen.findByText('First name is required.')).toBeInTheDocument();
    expect(screen.getByText('Last name is required.')).toBeInTheDocument();
    expect(screen.getByText('Email is required.')).toBeInTheDocument();
    expect(screen.getByText('Message is required.')).toBeInTheDocument();
  });

  it('sends the message and shows a thank-you note', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ message: 'ok' }), { status: 200 })
    );
    render(<Contact />);
    await userEvent.type(screen.getByLabelText(/first name/i), 'Jane');
    await userEvent.type(screen.getByLabelText(/last name/i), 'Doe');
    await userEvent.type(screen.getByLabelText(/email address/i), 'jane@example.com');
    await userEvent.type(screen.getByLabelText(/message/i), 'Hello!');
    await userEvent.click(screen.getByRole('button', { name: /submit/i }));

    expect(await screen.findByRole('status')).toHaveTextContent('Thank you! Your message has been sent.');
    expect(fetchMock).toHaveBeenCalledWith('/api/contacts', expect.objectContaining({ method: 'POST' }));
  });
});
