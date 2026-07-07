import { render } from '@testing-library/react-native';
import Title from '../components/Title';

test('renderiza el texto correctamente', () => {
  const { getByText } = render(<Title text="Hola Yenifer" />);
  expect(getByText('Hola Yenifer')).toBeTruthy();
});
