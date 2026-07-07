import { validateTime } from '../utils/validateTime';

test('acepta horarios válidos', () => {
  expect(validateTime('13:00')).toBe(true);
  expect(validateTime('00:30')).toBe(true);
});

test('rechaza horarios inválidos', () => {
  expect(validateTime('25:00')).toBe(false);
  expect(validateTime('hola')).toBe(false);
});
