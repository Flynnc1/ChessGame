import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

import Registration from './components/Registration';
import Login from './components/Login';
import ForgotPassword from './components/ForgotPassword';



test('renders Chess Game title when logged in', () => {
  localStorage.setItem('isLoggedIn', 'true');
  localStorage.setItem('username', 'testuser');

  render(<App />);

  const titleElement = screen.getByText(/Chess Game/i);
  expect(titleElement).toBeInTheDocument();

  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');
});

test('renders login page when not logged in', () => {
  render(<App />);

  const loginButton = screen.getByText(/Login/i);
  expect(loginButton).toBeInTheDocument();
});

test('handles login', () => {

  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');

  render(<App />);
  const loginScreenButton = screen.getByText(/Login to Play/);
  fireEvent.click(loginScreenButton);

  expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/Username/i), { target: { value: 'testuser' } });
  fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'password' } });

  const loginButton = screen.getByRole('button', { name: /Login/i, type: 'submit' });
  fireEvent.click(loginButton);

  expect(localStorage.getItem('isLoggedIn')).toBe('true');
  
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');
});

test('handles logout', () => {
  
  localStorage.setItem('isLoggedIn', 'false');

  render(<App />);

  expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/Username/i), { target: { value: 'testuser' } });
  fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'password' } });

  const loginButton = screen.getByRole('button', { name: /Login/i, type: 'submit' });
  fireEvent.click(loginButton);
  expect(localStorage.getItem('isLoggedIn')).toBe('true');


  const logoutButton = screen.getByText(/Logout/i);
  fireEvent.click(logoutButton);

  expect(localStorage.getItem('isLoggedIn')).toBe('false');


});



test('renders the Registration form', () => {
    localStorage.setItem('isLoggedIn', 'false');
    render(<App />);
    const signupButton = screen.getByRole('button', { name: /New? Register here./i });
    fireEvent.click(signupButton);

    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Confirm Password/i)).toBeInTheDocument();
    expect(screen.getByText(/Sign Up/i)).toBeInTheDocument();
});

test('shows an error when passwords do not match', () => {
    localStorage.setItem('isLoggedIn', 'false');
    render(<App />);
    const signupButton = screen.getByRole('button', { name: /New? Register here./i });
    fireEvent.click(signupButton);



    // Fill out the form
    fireEvent.change(screen.getByLabelText(/Username/i), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), { target: { value: 'different123' } });
    fireEvent.change(screen.getByLabelText(/Email \(optional\)/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/Experience Level \(optional\)/i), { target: { value: 'beginner' } });

    // Submit the form
    fireEvent.click(screen.getByText(/Sign Up/i));

    // Check that the error message is displayed
    expect(screen.getByText(/Passwords do not match!/i)).toBeInTheDocument();

    // Ensure onRegistration is not called
    expect(mockOnRegistration).not.toHaveBeenCalled();
});

test('calls onRegistration with correct inputs when passwords match', () => {
    localStorage.setItem('isLoggedIn', 'false');
    render(<App />);
    const signupButton = screen.getByRole('button', { name: /New? Register here./i });
    fireEvent.click(signupButton);

    // Fill out the form
    fireEvent.change(screen.getByLabelText(/Username/i), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText(/Email \(optional\)/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/Experience Level \(optional\)/i), { target: { value: 'beginner' } });

    // Submit the form
    fireEvent.click(screen.getByText(/Sign Up/i));

    // Check that onRegistration is called with correct arguments
    expect(mockOnRegistration).toHaveBeenCalledWith(
        'testuser',
        'password123',
        'password123',
        'test@example.com',
        'beginner'
    );

    // Ensure no error message is displayed
    expect(screen.queryByText(/Passwords do not match!/i)).not.toBeInTheDocument();
});


test('renders the reset password form', () => {
    localStorage.setItem('isLoggedIn', 'false');
    render(<App />);
    const resetPW = screen.getByRole('link', { name: /Forgot Password\?/i });;
    fireEvent.click(resetPW);

    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    expect(screen.getByText(/Login/i)).toBeInTheDocument();
});

test('attempts to reset password', () => {
    localStorage.setItem('isLoggedIn', 'false');
    render(<App />);
    const resetPW = screen.getByRole('link', { name: /Forgot Password\?/i });;
    fireEvent.click(resetPW);


    // Fill out the form
    fireEvent.change(screen.getByLabelText(/Username:/i), { target: { value: 'testuser' } });
    fireEvent.click(screen.getByText(/Reset Password/i));

    // Verify that the reset message is displayed
    expect(
        screen.getByText(
            /While you will submit a new password at this stage, the change will not be complete until you verify your authenticity through the email sent to you./i
        )
    ).toBeInTheDocument();
    // Enter the new password
    fireEvent.change(screen.getByLabelText(/New Password:/i), { target: { value: 'password456' } });
    fireEvent.click(screen.getByText(/Set New Password/i));
    // Verify that the success message is displayed
    expect(screen.getByText(/Your password has been successfully reset./i)).toBeInTheDocument();
    // Verify that the user is redirected to the login page
    expect(mockNavigate).toHaveBeenCalledWith('/login');
});
