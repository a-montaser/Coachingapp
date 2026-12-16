import { Text } from 'react-native';
import { render, screen } from '@testing-library/react-native';

test('renders', async () => {
  await render(<Text>Khatwa</Text>);
  expect(screen.getByText('Khatwa')).toBeTruthy();
});
