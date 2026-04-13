import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginPage from './page';
import { expect, vi, describe, it, beforeEach } from 'vitest';
import { useRouter } from 'next/navigation';

describe('LoginPage', () => {
  const mockPush = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useRouter as any).mockImplementation(() => ({
      push: mockPush,
    }));
  });

  it('renders login form correctly', () => {
    render(<LoginPage />);
    expect(screen.getByText('资金调度指挥中心')).toBeDefined();
    expect(screen.getByPlaceholderText('admin@dispatch.com')).toBeDefined();
    expect(screen.getByPlaceholderText('••••••••••••')).toBeDefined();
    expect(screen.getByRole('button', { name: /授权登录/i })).toBeDefined();
  });

  it('shows error message on failed login', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      json: async () => ({ success: false, message: 'Invalid credentials' }),
    });

    render(<LoginPage />);
    
    fireEvent.change(screen.getByPlaceholderText('admin@dispatch.com'), { target: { value: 'wrong@user.com' } });
    fireEvent.change(screen.getByPlaceholderText('••••••••••••'), { target: { value: 'wrongpass' } });
    fireEvent.click(screen.getByRole('button', { name: /授权登录/i }));

    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeDefined();
    });
  });

  it('redirects to dashboard on successful login', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, token: 'mock-token' }),
    });

    render(<LoginPage />);
    
    fireEvent.change(screen.getByPlaceholderText('admin@dispatch.com'), { target: { value: 'admin@dispatch.com' } });
    fireEvent.change(screen.getByPlaceholderText('••••••••••••'), { target: { value: 'admin123' } });
    fireEvent.click(screen.getByRole('button', { name: /授权登录/i }));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/dashboard');
    });
  });
});
