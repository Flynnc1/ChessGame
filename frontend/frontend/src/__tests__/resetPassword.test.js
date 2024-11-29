import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';


test('renders the reset password form', () => {
    localStorage.clear();
    render(<App />);
    const loginScreenButton = screen.getByText(/Login to Play/);
    fireEvent.click(loginScreenButton);

    const resetPW = screen.getByRole('link', { name: /Forgot Password\?/i });;
    fireEvent.click(resetPW);

    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
});



