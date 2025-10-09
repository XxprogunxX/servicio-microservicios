import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ModalFactory } from '../ModalFactory';
import { MODAL_TYPES } from '../ModalConstants';
import { useModal } from '../useModal';

// Props de prueba
const mockProps = {
  title: 'Test Modal',
  message: 'Test message',
  onConfirm: jest.fn(),
  onCancel: jest.fn(),
  isOpen: true
};

// Componente de prueba para usar useModal
const TestComponent = () => {
  const { showModal, hideModal, ModalComponent, MODAL_TYPES } = useModal();

  return (
    <div>
      <button onClick={() => showModal(MODAL_TYPES.CONFIRMATION, 'Test Modal', 'Test message')}>
        Show Modal
      </button>
      <button onClick={hideModal}>Hide Modal</button>
      <ModalComponent />
    </div>
  );
};

describe('ModalFactory - Patrón Factory Method', () => {
  describe('MODAL_TYPES', () => {
    test('debe exportar todos los tipos de modal', () => {
      expect(MODAL_TYPES.CONFIRMATION).toBe('confirmation');
      expect(MODAL_TYPES.SUCCESS).toBe('success');
      expect(MODAL_TYPES.ERROR).toBe('error');
      expect(MODAL_TYPES.INFO).toBe('info');
    });
  });

  describe('ModalFactory.createModal', () => {
    const mockProps = {
      isOpen: true,
      onClose: jest.fn(),
      title: 'Test Modal',
      message: 'Test message'
    };

    test('debe crear modal de confirmación correctamente', () => {
      const modal = ModalFactory.createModal(MODAL_TYPES.CONFIRMATION, {
        ...mockProps,
        onConfirm: jest.fn(),
        onCancel: jest.fn()
      });

      const { container } = render(modal);
      expect(container).toBeInTheDocument();
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Test message')).toBeInTheDocument();
      expect(screen.getByText('Confirmar')).toBeInTheDocument();
      expect(screen.getByText('Cancelar')).toBeInTheDocument();
    });

    test('debe crear modal de éxito correctamente', () => {
      const modal = ModalFactory.createModal(MODAL_TYPES.SUCCESS, mockProps);
      const { container } = render(modal);
      
      expect(container).toBeInTheDocument();
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Entendido')).toBeInTheDocument();
    });

    test('debe crear modal de error correctamente', () => {
      const modal = ModalFactory.createModal(MODAL_TYPES.ERROR, mockProps);
      const { container } = render(modal);
      
      expect(container).toBeInTheDocument();
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Cerrar')).toBeInTheDocument();
    });

    test('debe crear modal de información correctamente', () => {
      const modal = ModalFactory.createModal(MODAL_TYPES.INFO, mockProps);
      const { container } = render(modal);
      
      expect(container).toBeInTheDocument();
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Entendido')).toBeInTheDocument();
    });

    test('debe lanzar error para tipo de modal no soportado', () => {
      expect(() => {
        ModalFactory.createModal('INVALID_TYPE', mockProps);
      }).toThrow('Tipo de modal no soportado: INVALID_TYPE');
    });

    test('no debe renderizar modal cuando isOpen es false', () => {
      const modal = ModalFactory.createModal(MODAL_TYPES.INFO, {
        ...mockProps,
        isOpen: false
      });

      const { container } = render(modal);
      expect(container.firstChild).toBeNull();
    });
  });

  describe('useModal hook', () => {
    test('debe inicializar con estado correcto', () => {
      render(<TestComponent />);
      
      // El modal no debe estar visible inicialmente
      expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
    });

    test('debe mostrar modal cuando se llama showModal', () => {
      render(<TestComponent />);
      
      fireEvent.click(screen.getByText('Show Modal'));
      
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Test message')).toBeInTheDocument();
    });

    test('debe ocultar modal cuando se llama hideModal', () => {
      render(<TestComponent />);
      
      // Mostrar modal
      fireEvent.click(screen.getByText('Show Modal'));
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      
      // Ocultar modal
      fireEvent.click(screen.getByText('Hide Modal'));
      expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
    });

    test('debe manejar clics en botones del modal', () => {
      const onConfirm = jest.fn();
      const onCancel = jest.fn();
      
      const TestComponentWithCallbacks = () => {
        const { showModal, ModalComponent, MODAL_TYPES } = useModal();
        
        return (
          <div>
            <button onClick={() => showModal(MODAL_TYPES.CONFIRMATION, 'Test', 'Test message', onConfirm, onCancel)}>
              Show Modal
            </button>
            <ModalComponent />
          </div>
        );
      };

      render(<TestComponentWithCallbacks />);
      
      fireEvent.click(screen.getByText('Show Modal'));
      fireEvent.click(screen.getByText('Confirmar'));
      
      expect(onConfirm).toHaveBeenCalledTimes(1);
    });
  });

  describe('Estilos condicionales', () => {
    test('debe aplicar estilos correctos para modal de éxito', () => {
      const modal = ModalFactory.createModal(MODAL_TYPES.SUCCESS, mockProps);
      const { container } = render(modal);
      
      // Verificar que tiene las clases de éxito
      expect(container.querySelector('.bg-green-50')).toBeInTheDocument();
      expect(container.querySelector('.border-green-200')).toBeInTheDocument();
    });

    test('debe aplicar estilos correctos para modal de error', () => {
      const modal = ModalFactory.createModal(MODAL_TYPES.ERROR, mockProps);
      const { container } = render(modal);
      
      // Verificar que tiene las clases de error
      expect(container.querySelector('.bg-red-50')).toBeInTheDocument();
      expect(container.querySelector('.border-red-200')).toBeInTheDocument();
    });
  });
});
