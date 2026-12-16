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
    const total = (reduceMotion ? 0 : sp.morphMs) + sp.holdMs + sp.fadeMs;
    await act(() => jest.advanceTimersByTime(total - 1));
    expect(onDone).not.toHaveBeenCalled();
    await act(() => jest.advanceTimersByTime(1));
    expect(onDone).toHaveBeenCalledTimes(1);
  },
);
