import fs from 'fs';
import path from 'path';
import React from 'react';
import { render, screen } from '@testing-library/react';
import Main from './components/Main';
import Expertise from './components/Expertise';

const readStyle = (relativePath: string) =>
  fs.readFileSync(path.resolve(__dirname, relativePath), 'utf8');

describe('Mobile responsiveness', () => {
  it('prevents horizontal overflow globally and uses border-box sizing', () => {
    const indexScss = readStyle('./index.scss');
    expect(indexScss).toMatch(/box-sizing:\s*border-box/);
    expect(indexScss).toMatch(/overflow-x:\s*hidden/);
  });

  it('configures mobile hero styles without fixed background attachment or oversized headings', () => {
    const mainScss = readStyle('./assets/styles/Main.scss');
    expect(mainScss).toMatch(/background-attachment:\s*scroll/);
    expect(mainScss).toMatch(/clamp\(/);
  });

  it('wraps skill chips cleanly on small screens', () => {
    const expertiseScss = readStyle('./assets/styles/Expertise.scss');
    expect(expertiseScss).toMatch(/flex-wrap:\s*wrap/);
    expect(expertiseScss).toMatch(/white-space:\s*normal/);

    const { container } = render(<Expertise />);
    expect(container.querySelectorAll('.flex-chips').length).toBe(4);
  });

  it('reduces project and contact padding and makes submit button full-width on mobile', () => {
    const projectScss = readStyle('./assets/styles/Project.scss');
    const contactScss = readStyle('./assets/styles/Contact.scss');
    const timelineScss = readStyle('./assets/styles/Timeline.scss');

    expect(projectScss).toMatch(/@media\s*\(max-width:\s*768px\)/);
    expect(contactScss).toMatch(/width:\s*100%/);
    expect(timelineScss).toMatch(/@media\s*\(max-width:\s*768px\)/);
  });

  it('renders mobile social links in Main hero section', () => {
    const { container } = render(<Main />);
    const mobileSocials = container.querySelector('.mobile_social_icons');
    expect(mobileSocials).toBeInTheDocument();
    expect(mobileSocials?.querySelectorAll('a').length).toBe(3);
    expect(screen.getAllByRole('link', { name: /leetcode/i }).length).toBe(2);
  });
});
