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