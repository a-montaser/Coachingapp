import { act, render, screen } from '@testing-library/react-native';
import { component } from '@cfa/tokens';
import { useSettings } from '@/theme/settings';
import { SplashIntro } from './SplashIntro';

const sp = component.splash;

afterEach(() => jest.useRealTimers());

test.each([false, true])(
  'the opening animation hands over to the app (Reduce Motion: %s)',
  async (reduceMotion) => {
    jest.useFakeTimers();
    useSettings.setState({ devForce: { reduceTransparency: false, increaseContrast: false, reduceMotion } });
    const onDone = jest.fn();
    await render(<SplashIntro onDone={onDone} />);
    // Never in the way: touches pass through and screen readers skip it.
    const layer = screen.getByTestId('splash-intro', { includeHiddenElements: true });
    expect(layer.props.pointerEvents).toBe('none');
    await act(() => jest.advanceTimersByTime((reduceMotion ? 0 : sp.morphMs) + sp.holdMs));
    await act(() => jest.advanceTimersByTime(sp.fadeMs - 1));
    expect(onDone).not.toHaveBeenCalled();
    await act(() => jest.advanceTimersByTime(1));
    expect(onDone).toHaveBeenCalledTimes(1);
  },
);

test('after the animation the wordmark stays until the photos are in (D97)', async () => {
  jest.useFakeTimers();
  useSettings.setState({
    devForce: { reduceTransparency: false, increaseContrast: false, reduceMotion: false },
  });
  let finish = () => {};
  const waitFor = jest.fn(() => new Promise<void>((r) => (finish = r)));
  const onDone = jest.fn();
  await render(<SplashIntro waitFor={waitFor} onDone={onDone} />);
  // Nothing loads while the animation plays.
  await act(() => jest.advanceTimersByTime(sp.morphMs - 1));
  expect(waitFor).not.toHaveBeenCalled();
  await act(() => jest.advanceTimersByTime(1 + sp.holdMs + sp.fadeMs + 5000));
  expect(waitFor).toHaveBeenCalledTimes(1);
  expect(onDone).not.toHaveBeenCalled();
  await act(async () => finish());
  await act(() => jest.advanceTimersByTime(sp.fadeMs));
  expect(onDone).toHaveBeenCalledTimes(1);
});
