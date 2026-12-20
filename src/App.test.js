// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders fossilnode title', () => {
    render(<App />);
    const titleElement = screen.getByText(/fossilnode/i);
    expect(titleElement).toBeInTheDocument();
});
