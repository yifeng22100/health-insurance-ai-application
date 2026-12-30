import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import BodyCompositionCalculator from './BodyCompositionCalculator';

describe('BodyCompositionCalculator', () => {
  it('computes BMI and body fat % from the default height/weight/age/sex', () => {
    render(<BodyCompositionCalculator />);

    // 70kg / (1.70m)^2 = 24.2
    expect(screen.getByText('24.2')).toBeInTheDocument();
    expect(screen.getByText('Healthy range')).toBeInTheDocument();

    // Deurenberg formula for a 35-year-old male at BMI 24.2 => ~20.9%
    expect(screen.getByText('20.9')).toBeInTheDocument();
    expect(screen.getByText('Acceptable')).toBeInTheDocument();
  });

  it('recalculates body fat % when sex changes, BMI held constant', () => {
    render(<BodyCompositionCalculator />);

    fireEvent.click(screen.getByRole('button', { name: 'Female' }));

    expect(screen.getByText('24.2')).toBeInTheDocument(); // BMI is sex-independent
    expect(screen.getByText('31.7')).toBeInTheDocument(); // body fat % is not
    expect(screen.queryByText('20.9')).not.toBeInTheDocument();
  });

  it('switches to imperial inputs without crashing', () => {
    render(<BodyCompositionCalculator />);

    fireEvent.click(screen.getByText('ft·in / lb'));

    expect(screen.getByText('BMI')).toBeInTheDocument();
  });
});
