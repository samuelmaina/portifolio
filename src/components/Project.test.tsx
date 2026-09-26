import React from 'react';
import { render, screen } from '@testing-library/react';
import Project from './Project';

describe('Project component', () => {
  it('renders the Projects heading', () => {
    render(<Project />);
    expect(screen.getByRole('heading', { name: /projects/i })).toBeInTheDocument();
  });

  it('renders exactly one project for Eshe E-health', () => {
    const { container } = render(<Project />);
    const projectCards = container.querySelectorAll('.project');
    expect(projectCards.length).toBe(1);
    expect(screen.getByText(/Eshe E-health/i)).toBeInTheDocument();
  });

  it('provides a link to visit esheehealth.co.ke', () => {
    render(<Project />);
    const visitLink = screen.getByRole('link', { name: /visit project/i });
    expect(visitLink).toHaveAttribute('href', 'https://esheehealth.co.ke');
  });
});
