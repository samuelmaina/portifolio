import fs from 'fs';
import path from 'path';
import React from 'react';
import { render, screen } from '@testing-library/react';
import Main from './components/Main';
import Expertise from './components/Expertise';

const readSource = (relativePath: string) =>
  fs.readFileSync(path.resolve(__dirname, relativePath), 'utf8');

describe('Mobile responsiveness', () => {
  it('prevents horizontal overflow globally and uses border-box sizing', () => {
    const tailwindConfig = fs.readFileSync(
      path.resolve(__dirname, '../tailwind.config.js'),
      'utf8'
    );
    expect(tailwindConfig).toMatch(/boxSizing:\s*'border-box'/);
    expect(tailwindConfig).toMatch(/overflowX:\s*'hidden'/);
  });

  it('configures mobile hero styles without fixed background attachment or oversized headings', () => {
    const mainSource = readSource('./components/Main.tsx');
    expect(mainSource).toMatch(/md:bg-fixed/);
    expect(mainSource).toMatch(/clamp\(/);
  });

  it('wraps skill chips cleanly on small screens', () => {
    const expertiseSource = readSource('./components/Expertise.tsx');
    expect(expertiseSource).toMatch(/flex-wrap/);
    expect(expertiseSource).toMatch(/whitespace-normal/);

    const { container } = render(<Expertise />);
    expect(container.querySelectorAll('.flex-chips').length).toBe(6);
  });

  it('reduces project and contact padding and makes submit button full-width on mobile', () => {
    const projectSource = readSource('./components/Project.tsx');
    const contactSource = readSource('./components/Contact.tsx');
    const timelineSource = readSource('./components/Timeline.tsx');

    expect(projectSource).toMatch(/md:grid-cols-2/);
    expect(projectSource).toMatch(/max-w-\[1040px\]/);
    expect(contactSource).toMatch(/xs:\s*"stretch"/);
    expect(timelineSource).toMatch(/md:text-\[1\.2rem\]/);
  });

  it('renders mobile social links in Main hero section', () => {
    const { container } = render(<Main />);
    const mobileSocials = container.querySelector('.mobile_social_icons');
    expect(mobileSocials).toBeInTheDocument();
    expect(mobileSocials?.querySelectorAll('a').length).toBe(3);
    expect(screen.getAllByRole('link', { name: /leetcode/i }).length).toBe(2);
  });
});
