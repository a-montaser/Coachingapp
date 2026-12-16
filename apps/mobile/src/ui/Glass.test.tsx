import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import { dark, light } from '@cfa/tokens';
import '@/i18n';
import { useSettings } from '@/theme/settings';
import { Glass } from './Glass';
import { TabBar } from './TabBar';

const flat = (s: unknown): Record<string, unknown> =>
  Array.isArray(s) ? Object.assign({}, ...s.flat(Infinity).filter(Boolean)) : (s as Record<string, unknown>);

beforeEach(() =>
  useSettings.setState({
    theme: 'light',
    lang: 'en',
    devForce: { reduceTransparency: false, increaseContrast: false, reduceMotion: false },
  }),
);

test('chrome is flat (D82): solid glass-frosted with a 1 pt glass-stroke line (D84), in light and dark', async () => {
  await render(
    <Glass radius={20}>
      <Text>x</Text>
    </Glass>,
  );
  let style = flat(screen.getByText('x').parent?.props.style);
  expect(style).toMatchObject({
    backgroundColor: light.glassFrosted,
    borderWidth: 1,
    borderColor: light.glassStroke,
  });

  useSettings.setState({ theme: 'dark' });
  await render(
    <Glass radius={20} prominent>
      <Text>p</Text>
    </Glass>,
  );
  style = flat(screen.getByText('p').parent?.props.style);
  expect(style).toMatchObject({
    backgroundColor: dark.glassFrosted,
    borderWidth: 1.5,
    borderColor: dark.glassLabel,
  });
});

test('Increase Contrast turns the rim into 1.5 pt label', async () => {
  useSettings.setState({
    devForce: { reduceTransparency: false, increaseContrast: true, reduceMotion: false },
  });
  await render(
    <Glass radius={20}>
      <Text>y</Text>
    </Glass>,
  );
  const style = flat(screen.getByText('y').parent?.props.style);
  expect(style.borderWidth).toBe(1.5);
  expect(style.borderColor).toBe(light.label);
});

test('tab bar: the selected tab is brand blue, the others grey, the unread badge blue (D82)', async () => {
  await render(<TabBar active="explore" onSelect={() => {}} unreadMessages={3} />);
  await fireEvent(screen.getByTestId('tab-bar'), 'layout', {
    nativeEvent: { layout: { width: 361, height: 64 } },
  });
  expect(screen.getByRole('tab', { name: 'Explore' })).toBeSelected();
  expect(screen.getByText('Explore')).toHaveStyle({ color: light.brandText });
  expect(screen.getByText('Home')).toHaveStyle({ color: light.label2 });
  expect(screen.getByText('3')).toHaveStyle({ color: light.onBrand });
});
