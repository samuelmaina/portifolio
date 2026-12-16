import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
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

  it('renders slider controls, counter, and dot indicators for multiple images', () => {
    render(<Project />);
    expect(screen.getByRole('button', { name: /previous slide/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /next slide/i })).toBeInTheDocument();
    expect(screen.getByText('1 / 5')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /go to slide 3/i })).toBeInTheDocument();
  });

  it('navigates slides with next/previous buttons and wraps around', () => {
    render(<Project />);
    const prevBtn = screen.getByRole('button', { name: /previous slide/i });
    const nextBtn = screen.getByRole('button', { name: /next slide/i });

    fireEvent.click(nextBtn);
    expect(screen.getByText('2 / 5')).toBeInTheDocument();

    fireEvent.click(prevBtn);
    expect(screen.getByText('1 / 5')).toBeInTheDocument();

    fireEvent.click(prevBtn);
    expect(screen.getByText('5 / 5')).toBeInTheDocument();

    fireEvent.click(nextBtn);
    expect(screen.getByText('1 / 5')).toBeInTheDocument();
  });

  it('jumps to a slide via dot indicators and thumbnails', () => {
    render(<Project />);
    fireEvent.click(screen.getByRole('button', { name: /go to slide 4/i }));
    expect(screen.getByText('4 / 5')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /view screenshot 2/i }));
    expect(screen.getByText('2 / 5')).toBeInTheDocument();
  });

  it('supports keyboard ArrowRight and ArrowLeft navigation on the slider', () => {
    render(<Project />);
    const slider = screen.getByRole('region', { name: /eshe e-health screenshots/i });

    fireEvent.keyDown(slider, { key: 'ArrowRight' });
    expect(screen.getByText('2 / 5')).toBeInTheDocument();

    fireEvent.keyDown(slider, { key: 'ArrowLeft' });
    expect(screen.getByText('1 / 5')).toBeInTheDocument();
  });

  it('supports touch swipe navigation for mobile screens', () => {
    render(<Project />);
    const slider = screen.getByRole('region', { name: /eshe e-health screenshots/i });

    fireEvent.touchStart(slider, { touches: [{ clientX: 250 }] });
    fireEvent.touchEnd(slider, { changedTouches: [{ clientX: 120 }] });
    expect(screen.getByText('2 / 5')).toBeInTheDocument();

    fireEvent.touchStart(slider, { touches: [{ clientX: 120 }] });
    fireEvent.touchEnd(slider, { changedTouches: [{ clientX: 250 }] });
    expect(screen.getByText('1 / 5')).toBeInTheDocument();
  });
});
