import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';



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

//BROKEN TEST CASE ON SOME MACHINES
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

//BROKEN TEST CASE ON SOME MACHINES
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
  localStorage.clear();
  render(<App />);
  // const loginScreenButton = screen.getByText(/Login to Play/);
  // fireEvent.click(loginScreenButton);

  // Click the signup button
  const signupButton = screen.getByRole('button', { name: /New\? Register here\./i });
  fireEvent.click(signupButton);

  // Debugging: Check if the signup button was clicked
  console.log('Signup button clicked');
  console.log('Current URL:', window.location.href);
  console.log('Signup button still in document:', screen.queryByRole('button', { name: /New\? Register here\./i }) !== null);

  // Check if the redirection happened
  expect(window.location.href).toBe('http://localhost/register');

  // Ensure the registration form is rendered
  expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Confirm Password/i)).toBeInTheDocument();
  expect(screen.getByText(/Sign Up/i)).toBeInTheDocument();
});



