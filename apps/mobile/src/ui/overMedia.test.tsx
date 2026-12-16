import { render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { light } from '@cfa/tokens';
import '@/i18n';
import { useSettings } from '@/theme/settings';
import { Button } from './Button';

const labelColor = () => StyleSheet.flatten(screen.getByText('Sign in').props.style).color;

beforeEach(() => useSettings.setState({ theme: 'light' }));

test('over a photo the button is a flat white pill with the navy chrome label (D82)', async () => {
  await render(<Button label="Sign in" variant="secondary" overMedia onPress={() => {}} />);
  expect(labelColor()).toBe(light.glassLabel);
});

test('away from media, secondary is a solid outline button with brand text (owner revision D55)', async () => {
  await render(<Button label="Sign in" variant="secondary" onPress={() => {}} />);
  expect(labelColor()).toBe(light.brandText);
});
