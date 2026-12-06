import React from 'react';
import { render, screen } from '@testing-library/react';
import Timeline from './Timeline';

describe('Timeline component', () => {
  it('renders the Experience heading', () => {
    render(<Timeline />);
    expect(screen.getByRole('heading', { name: /experience/i })).toBeInTheDocument();
  });

  it('renders the 4 experience entries from the resume', () => {
    render(<Timeline />);
    expect(screen.getByText(/Eshe E-health · Nairobi, Kenya/i)).toBeInTheDocument();
    expect(screen.getByText(/Tanda · Nairobi, Kenya/i)).toBeInTheDocument();
    expect(screen.getByText(/E&M Technologies · Nairobi, Kenya/i)).toBeInTheDocument();
    expect(screen.getByText(/Ersilia Open-Source Initiative · Barcelona, Spain \(Remote\)/i)).toBeInTheDocument();
  });

  it('renders healthcare and wallet details in descriptions', () => {
    render(<Timeline />);
    expect(screen.getByText(/healthcare platform/i)).toBeInTheDocument();
    expect(screen.getByText(/digital wallet infrastructure/i)).toBeInTheDocument();
  });
});
