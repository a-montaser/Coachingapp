import { act, fireEvent, render, renderHook, screen } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { light, motion } from '@cfa/tokens';
import '@/i18n';
import { useSettings } from '@/theme/settings';
import { Banner } from './Banner';
import { BottomActionBar } from './BottomActionBar';
import { Button } from './Button';
import { ErrorText } from './ErrorText';
import { NavigationBar } from './NavigationBar';
import { Pill } from './Pill';
import { useSheetOptions } from './Sheet';
import { TabBar, useMinimiseOnScroll, useTabBarBottom } from './TabBar';
import { Toast } from './Toast';

beforeEach(() =>
  useSettings.setState({
    theme: 'light',
    devForce: { reduceTransparency: false, increaseContrast: false, reduceMotion: false },
  }),
);

test('Toast is announced and hides itself after ~2.6 s', async () => {
  jest.useFakeTimers();
  const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
  const onHide = jest.fn();
  await render(<Toast message="Booking cancelled" visible onHide={onHide} />);
  expect(announce).toHaveBeenCalledWith('Booking cancelled');
  await act(async () => jest.advanceTimersByTime(motion.toastHoldMs - 1));
  expect(onHide).not.toHaveBeenCalled();
  await act(async () => jest.advanceTimersByTime(1));
  expect(onHide).toHaveBeenCalledTimes(1);
  jest.useRealTimers();
});

const scroll = (y: number) => ({ nativeEvent: { contentOffset: { y } } }) as never;

test('minimise on scroll: down minimises, up restores, the top always restores', async () => {
  const { result } = await renderHook(() => useMinimiseOnScroll());
  await act(async () => result.current.onScroll(scroll(200)));
  expect(result.current.minimised).toBe(true);
  await act(async () => result.current.onScroll(scroll(150)));
  expect(result.current.minimised).toBe(false);
  await act(async () => result.current.onScroll(scroll(400)));
  await act(async () => result.current.onScroll(scroll(0)));
  expect(result.current.minimised).toBe(false);
  await act(async () => result.current.onScroll(scroll(4))); // under the jitter threshold
  expect(result.current.minimised).toBe(false);
});

test('TabBar: five tabs, active one selected, unread count in the Messages label', async () => {
  const onSelect = jest.fn();
  await render(<TabBar active="home" onSelect={onSelect} unreadMessages={3} />);
  expect(screen.getAllByRole('tab')).toHaveLength(5);
  expect(screen.getByRole('tab', { name: 'Home' })).toBeSelected();
  await fireEvent.press(screen.getByRole('tab', { name: 'Messages, 3 unread' }));
  expect(onSelect).toHaveBeenCalledWith('messages');
  // Khatwa (D82): attention is brand blue, never red.
  expect(screen.getByText('3', { includeHiddenElements: true }).parent).toHaveStyle({
    backgroundColor: light.brand,
  });
});

test('tab bar sits 26 pt above the home indicator (§4.4)', async () => {
  const insets = (bottom: number) => ({ top: 0, left: 0, right: 0, bottom });
  const { result } = await renderHook(() => useTabBarBottom(), {
    wrapper: ({ children }) => (
      <SafeAreaInsetsContext.Provider value={insets(34)}>{children}</SafeAreaInsetsContext.Provider>
    ),
  });
  expect(result.current).toBe(8 + 5 + 26); // iPhone 16 Pro: indicator top at 13 pt
  const none = await renderHook(() => useTabBarBottom(), {
    wrapper: ({ children }) => (
      <SafeAreaInsetsContext.Provider value={insets(0)}>{children}</SafeAreaInsetsContext.Provider>
    ),
  });
  expect(none.result.current).toBe(26); // no home indicator
});

test('minimised TabBar shows the active tab and a jump button (Home when on Messages)', async () => {
  const onRestore = jest.fn();
  const onSelect = jest.fn();
  await render(<TabBar active="messages" onSelect={onSelect} minimised onRestore={onRestore} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Messages' }));
  expect(onRestore).toHaveBeenCalled();
  await fireEvent.press(screen.getByRole('button', { name: 'Home' }));
  expect(onSelect).toHaveBeenCalledWith('home');
});

test('NavigationBar: labelled back, up to two labelled actions, and an inline title (heading) without a hero', async () => {
  const onBack = jest.fn();
  await render(
    <NavigationBar
      title="Booking"
      onBack={onBack}
      actions={[
        { icon: 'share', label: 'Share', onPress: () => {} },
        { icon: 'more', label: 'More', onPress: () => {} },
      ]}
    />,
  );
  expect(screen.getByRole('header', { name: 'Booking' })).toBeOnTheScreen(); // prototype Book: title in the bar
  await fireEvent.press(screen.getByRole('button', { name: 'Back' }));
  expect(onBack).toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'More' })).toBeOnTheScreen();
});

test('BottomActionBar puts caption and price on glass labels next to the action', async () => {
  await render(
    <BottomActionBar caption="Sat 17 Oct · 11:00 · 2 seats" price="1,300 EGP">
      <Button label="Reserve" variant="primary" onPress={() => {}} />
    </BottomActionBar>,
  );
  expect(screen.getByText('1,300 EGP')).toHaveStyle({ color: light.glassLabel });
  expect(screen.getByRole('button', { name: 'Reserve' })).toBeOnTheScreen();
});

test('sheet content is solid glass-frosted, flat on every platform (D82)', async () => {
  const sheet = await renderHook(() => useSheetOptions());
  expect(sheet.result.current.presentation).toBe('formSheet');
  expect(sheet.result.current.contentStyle.backgroundColor).toBe(light.glassFrosted);
});

test('Text inside Toast stays visible under Reduce Motion (no animation, content always shown)', async () => {
  useSettings.setState({
    devForce: { reduceTransparency: false, increaseContrast: false, reduceMotion: true },
  });
  await render(<Toast message="Saved" visible onHide={() => {}} />);
  expect(screen.getByText('Saved')).toBeOnTheScreen();
});

test('TabBar for a signed-in instructor: Messages and Profile only; minimised it jumps to Profile (D67)', async () => {
  const onSelect = jest.fn();
  await render(<TabBar active="messages" onSelect={onSelect} tabs={['messages', 'profile']} />);
  expect(screen.getAllByRole('tab').map((t) => t.props.accessibilityLabel)).toEqual(['Messages', 'Profile']);

  await render(<TabBar active="messages" onSelect={onSelect} tabs={['messages', 'profile']} minimised />);
  await fireEvent.press(screen.getByRole('button', { name: 'Profile' }));
  expect(onSelect).toHaveBeenCalledWith('profile');
});

test('status without colour (D82, D84): warnings an alert icon, errors an info icon, confirmed a tick, waiting a clock', async () => {
  // SF Symbol names reach the native view as props, so the rendered tree shows which icon is drawn.
  const tree = () => JSON.stringify(screen.toJSON());
  await render(<Banner text="Payment failed" />);
  expect(tree()).toContain('exclamationmark.triangle');
  await render(<ErrorText>Wrong code</ErrorText>);
  expect(tree()).toContain('info.circle');
  expect(screen.getByText('Wrong code')).toBeOnTheScreen();
  await render(<Pill label="Confirmed" tone="ok" />);
  expect(tree()).toContain('checkmark');
  await render(<Pill label="Payment due" tone="warn" />);
  expect(tree()).toContain('clock');
  await render(<Pill label="Ends soon" tone="neutral" />);
  expect(tree()).not.toContain('checkmark');
});
