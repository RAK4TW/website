import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Footer from './Footer';

describe('Footer component', () => {
  it('renders copyright with the current year', async () => {
    const footer = await Footer();
    render(footer);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
    expect(screen.getByText(/Ryan Koskela/)).toBeInTheDocument();
  });
});