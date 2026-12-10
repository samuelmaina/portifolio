import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import Contact from './Contact';

jest.mock('@emailjs/browser', () => ({
  __esModule: true,
  default: {
    send: jest.fn(),
  },
}));

describe('Contact component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders contact heading, direct contact info, and social links', () => {
    render(<Contact />);
    expect(screen.getByRole('heading', { name: /contact me/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /samuelmainaswe@gmail\.com/i })).toHaveAttribute(
      'href',
      'mailto:samuelmainaswe@gmail.com'
    );
    expect(screen.getByRole('link', { name: /\+2547 11 516 786/i })).toBeInTheDocument();
    expect(screen.getByText(/nairobi, kenya/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /leetcode/i })).toBeInTheDocument();
  });

  it('shows validation errors when submitting empty required fields', () => {
    render(<Contact />);
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByText(/name must be between 2 and 50 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/message must be between 10 and 1000 characters/i)).toBeInTheDocument();
    expect(emailjs.send).not.toHaveBeenCalled();
  });

  it('submits valid form data and shows confirmation feedback', async () => {
    (emailjs.send as jest.Mock).mockResolvedValueOnce({ status: 200, text: 'OK' });

    render(<Contact />);
    fireEvent.change(screen.getByLabelText(/your name/i), {
      target: { value: 'Jane Doe' },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'jane@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'Hello Samuel, I would like to discuss a backend engineering role.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(emailjs.send).toHaveBeenCalledTimes(1);
    });
    expect(await screen.findByText(/message received!/i)).toBeInTheDocument();
  });
});
