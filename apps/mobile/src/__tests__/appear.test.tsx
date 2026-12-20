import { act, render, screen } from '@testing-library/react-native';
import { StyleSheet, Text } from 'react-native';
import { Appear } from '@/walkthrough/ui';

// The nearest ancestor that carries an opacity: the Appear layer.
const opacity = () => {
  let node = screen.getByTestId('content').parent;
  while (node && StyleSheet.flatten(node.props.style)?.opacity === undefined) node = node.parent;
  return StyleSheet.flatten(node?.props.style)?.opacity;
};

test('a kept-mounted screen shown again starts invisible, exactly like a newly opened one', async () => {
  jest.useFakeTimers();
  const view = await render(
    <Appear reduced={false} replay="a">
      <Text testID="content">Explore</Text>
    </Appear>,
  );
  expect(opacity()).toBe(0);
  await act(() => jest.advanceTimersByTime(1000));
  expect(opacity()).toBe(1);
  // Shown again: the first frame is already at 0, not the old 1 reset afterwards.
  await view.rerender(
    <Appear reduced={false} replay="b">
      <Text testID="content">Explore</Text>
    </Appear>,
  );
  expect(opacity()).toBe(0);
  await act(() => jest.advanceTimersByTime(1000));
  expect(opacity()).toBe(1);
  jest.useRealTimers();
});
