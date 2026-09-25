import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  class MockIntersectionObserver implements IntersectionObserver {
    readonly root: Element | null = null;
    readonly rootMargin: string = '';
    readonly thresholds: ReadonlyArray<number> = [];
    disconnect = jest.fn();
    observe = jest.fn();
    takeRecords = jest.fn(() => []);
    unobserve = jest.fn();
  }
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: MockIntersectionObserver,
  });
});

test('renders portfolio app component without crashing', () => {
  const { container } = render(<App />);
  expect(container.firstChild).toHaveClass('main-container');
});

test('defaults to dark mode theme', () => {
  const { container } = render(<App />);
  expect(container.firstChild).toHaveClass('dark-mode');
});


