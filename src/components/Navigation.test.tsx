import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Navigation from './Navigation';

describe('Navigation component', () => {
  it('opens the mobile navigation drawer and scrolls to a selected section', () => {
    const scrollIntoViewMock = jest.fn();
    const targetEl = document.createElement('div');
    targetEl.id = 'projects';
    targetEl.scrollIntoView = scrollIntoViewMock;
    document.body.appendChild(targetEl);

    render(<Navigation parentToChild={{ mode: 'dark' }} modeChange={jest.fn()} />);

    const menuButton = screen.getByRole('button', { name: /open drawer/i });
    fireEvent.click(menuButton);

    expect(screen.getByText(/menu/i)).toBeInTheDocument();

    const projectNavButtons = screen.getAllByText(/projects/i);
    fireEvent.click(projectNavButtons[projectNavButtons.length - 1]);

    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: 'smooth' });
    document.body.removeChild(targetEl);
  });

  it('opens the mobile navigation drawer on the right side of the screen', () => {
    render(<Navigation parentToChild={{ mode: 'dark' }} modeChange={jest.fn()} />);

    const menuButton = screen.getByRole('button', { name: /open drawer/i });
    fireEvent.click(menuButton);

    const drawerPaper = document.querySelector('.MuiDrawer-paper');
    expect(drawerPaper).not.toBeNull();
    expect(drawerPaper).toHaveClass('MuiDrawer-paperAnchorRight');
    expect(drawerPaper).not.toHaveClass('MuiDrawer-paperAnchorLeft');
  });
});
