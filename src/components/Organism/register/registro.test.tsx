import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Registro from './register';

describe('Registro component', () => {
  test('renders the form', () => {
    render(<Registro />);
    expect(screen.getByText(/REGISTRO INSTITUCIONAL/i)).toBeInTheDocument();
  });

  test('displays error message for invalid institutional code', () => {
    render(<Registro />);
    const input = screen.getByPlaceholderText(/Código institucional/i);
    fireEvent.change(input, { target: { value: '123456789' } });
    fireEvent.blur(input);
    expect(screen.getByText(/Solo se permiten letras y números. Máximo 8 caracteres./i)).toBeInTheDocument();
  });

  test('validates and submits the form', async () => {
    render(<Registro />);

    fireEvent.change(screen.getByPlaceholderText(/Nombre de usuario/i), { target: { value: 'user123' } });
    fireEvent.change(screen.getByPlaceholderText(/Contraseña/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByPlaceholderText(/Código institucional/i), { target: { value: '12345678' } });
    fireEvent.change(screen.getByPlaceholderText(/Nombres/i), { target: { value: 'John' } });
    fireEvent.change(screen.getByPlaceholderText(/Apellidos/i), { target: { value: 'Doe' } });
    fireEvent.change(screen.getByPlaceholderText(/Correo institucional/i), { target: { value: 'john.doe@unmsm.edu.pe' } });
    fireEvent.change(screen.getByPlaceholderText(/Correo personal/i), { target: { value: 'john.doe@example.com' } });
    fireEvent.change(screen.getByPlaceholderText(/Celular/i), { target: { value: '987654321' } });

    fireEvent.click(screen.getByText(/Crear/i));

    await waitFor(() => expect(screen.getByText(/Datos enviados correctamente al backend./i)).toBeInTheDocument());
  });

  test('displays modal after successful submission', async () => {
    render(<Registro />);

    fireEvent.change(screen.getByPlaceholderText(/Nombre de usuario/i), { target: { value: 'user123' } });
    fireEvent.change(screen.getByPlaceholderText(/Contraseña/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByPlaceholderText(/Código institucional/i), { target: { value: '12345678' } });
    fireEvent.change(screen.getByPlaceholderText(/Nombres/i), { target: { value: 'John' } });
    fireEvent.change(screen.getByPlaceholderText(/Apellidos/i), { target: { value: 'Doe' } });
    fireEvent.change(screen.getByPlaceholderText(/Correo institucional/i), { target: { value: 'john.doe@unmsm.edu.pe' } });
    fireEvent.change(screen.getByPlaceholderText(/Correo personal/i), { target: { value: 'john.doe@example.com' } });
    fireEvent.change(screen.getByPlaceholderText(/Celular/i), { target: { value: '987654321' } });

    fireEvent.click(screen.getByText(/Crear/i));

    await waitFor(() => expect(screen.getByText(/Modal registrado/i)).toBeInTheDocument());
  });
});
