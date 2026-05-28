import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from './Button';

describe('Button', () => {
  it('renders the label', () => {
    render(<Button label='Save changes' />);

    expect(
      screen.getByRole('button', { name: 'Save changes' }),
    ).toBeInTheDocument();
  });

  it('calls onClick when selected', async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();

    render(<Button label='Save changes' onClick={onClick} />);

    await user.click(screen.getByRole('button', { name: 'Save changes' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
