import { render, screen } from '@testing-library/react';
import App from './App';

test('mostra o título da página inicial', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: /Automatizador de Testes e apps mobile em React Native/i })
  ).toBeInTheDocument();
});

test('lista os apps, os projetos com IA e o NɅCO', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 2, name: /Três apps em React Native e Expo/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: /Jarvis/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /NɅCO/i })).toBeInTheDocument();
});

test('mostra o teste automatizado rodando no hero', () => {
  render(<App />);
  expect(screen.getByRole('img', { name: /teste automatizado de login e carrinho/i })).toBeInTheDocument();
  expect(screen.getByText(/abre a tela de login/i)).toBeInTheDocument();
});
