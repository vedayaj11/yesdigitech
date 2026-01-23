import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { TopPromoBar } from './TopPromoBar';

// Mock timers for testing
jest.useFakeTimers();

describe('TopPromoBar', () => {
  afterEach(() => {
    jest.clearAllTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('renders teal promotional bar with "Convertible Cribs" text', () => {
    render(<TopPromoBar />);
    expect(screen.getByText('Convertible Cribs')).toBeInTheDocument();
  });

  it('renders yellow promotional bar with "10% OFF" text', () => {
    render(<TopPromoBar />);
    expect(screen.getByText('10% OFF')).toBeInTheDocument();
  });

  it('displays initial countdown timer', () => {
    render(<TopPromoBar initialTimeSeconds={3600} />);
    // 3600 seconds = 01:00:00
    expect(screen.getByText('01:00:00')).toBeInTheDocument();
  });

  it('counts down correctly after 1 second', () => {
    render(<TopPromoBar initialTimeSeconds={3600} />);
    
    // Initially shows 01:00:00
    expect(screen.getByText('01:00:00')).toBeInTheDocument();
    
    // Advance timer by 1 second
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    
    // Should now show 00:59:59
    expect(screen.getByText('00:59:59')).toBeInTheDocument();
  });

  it('counts down correctly after multiple seconds', () => {
    render(<TopPromoBar initialTimeSeconds={10} />);
    
    // Initially shows 00:00:10
    expect(screen.getByText('00:00:10')).toBeInTheDocument();
    
    // Advance timer by 5 seconds
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    
    // Should now show 00:00:05
    expect(screen.getByText('00:00:05')).toBeInTheDocument();
  });

  it('stops at 00:00:00 when countdown reaches zero', () => {
    render(<TopPromoBar initialTimeSeconds={2} />);
    
    // Advance timer by 3 seconds (more than the initial time)
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    
    // Should show 00:00:00 and not go negative
    expect(screen.getByText('00:00:00')).toBeInTheDocument();
  });

  it('hides on mobile by default', () => {
    const { container } = render(<TopPromoBar />);
    const wrapper = container.querySelector('div');
    expect(wrapper).toHaveClass('hidden', 'sm:block');
  });

  it('shows on mobile when hideOnMobile is false', () => {
    const { container } = render(<TopPromoBar hideOnMobile={false} />);
    const wrapper = container.querySelector('div');
    expect(wrapper).not.toHaveClass('hidden');
  });

  it('formats time correctly with leading zeros', () => {
    render(<TopPromoBar initialTimeSeconds={125} />);
    // 125 seconds = 00:02:05
    expect(screen.getByText('00:02:05')).toBeInTheDocument();
  });

  it('formats hours, minutes, and seconds correctly', () => {
    render(<TopPromoBar initialTimeSeconds={7384} />);
    // 7384 seconds = 2 hours, 3 minutes, 4 seconds = 02:03:04
    expect(screen.getByText('02:03:04')).toBeInTheDocument();
  });

  it('has correct styling for teal bar', () => {
    render(<TopPromoBar />);
    const tealBar = screen.getByText('Convertible Cribs').closest('div');
    expect(tealBar).toHaveClass('bg-teal-600', 'text-white', 'py-2', 'px-4', 'text-center');
  });

  it('has correct styling for yellow bar', () => {
    const { container } = render(<TopPromoBar />);
    const yellowBar = container.querySelector('.bg-yellow-400');
    expect(yellowBar).toHaveClass('bg-yellow-400', 'text-gray-900', 'py-2', 'px-4', 'text-center');
  });
});
