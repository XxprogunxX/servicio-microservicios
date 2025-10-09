import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  withLogging,
  withPermissions,
  withConditionalStyling,
  withLoading,
  withErrorHandling,
  withMultipleDecorators
} from '../Decorators';

// Componente de prueba base
const TestComponent = ({ children, ...props }) => (
  <div data-testid="test-component" {...props}>
    {children || 'Test Component'}
  </div>
);

describe('Decorators - Patrón Decorator', () => {
  describe('withLogging', () => {
    test('debe envolver componente con funcionalidad de logging', () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      
      const LoggedComponent = withLogging(TestComponent, 'TestComponent');
      render(<LoggedComponent />);
      
      expect(consoleSpy).toHaveBeenCalledWith('[TestComponent] Componente montado');
      
      consoleSpy.mockRestore();
    });

    test('debe loggear props cuando cambian', () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      
      const LoggedComponent = withLogging(TestComponent, 'TestComponent');
      const { rerender } = render(<LoggedComponent prop1="value1" />);
      
      rerender(<LoggedComponent prop1="value2" />);
      
      expect(consoleSpy).toHaveBeenCalledWith(
        '[TestComponent] Props actualizadas:',
        expect.objectContaining({ prop1: 'value2' })
      );
      
      consoleSpy.mockRestore();
    });
  });

  describe('withPermissions', () => {
    const userWithPermissions = {
      permissions: ['read:inscripciones', 'write:inscripciones']
    };

    const userWithoutPermissions = {
      permissions: ['read:inscripciones']
    };

    test('debe renderizar componente cuando usuario tiene permisos', () => {
      const ProtectedComponent = withPermissions(TestComponent, ['read:inscripciones']);
      render(<ProtectedComponent user={userWithPermissions} />);
      
      expect(screen.getByTestId('test-component')).toBeInTheDocument();
    });

    test('debe mostrar mensaje de acceso restringido cuando usuario no tiene permisos', () => {
      const ProtectedComponent = withPermissions(TestComponent, ['write:inscripciones']);
      render(<ProtectedComponent user={userWithoutPermissions} />);
      
      expect(screen.getByText('Acceso Restringido')).toBeInTheDocument();
      expect(screen.getByText('No tienes permisos para acceder a esta funcionalidad.')).toBeInTheDocument();
      expect(screen.queryByTestId('test-component')).not.toBeInTheDocument();
    });

    test('debe mostrar mensaje de acceso restringido cuando usuario no existe', () => {
      const ProtectedComponent = withPermissions(TestComponent, ['read:inscripciones']);
      render(<ProtectedComponent />);
      
      expect(screen.getByText('Acceso Restringido')).toBeInTheDocument();
    });

    test('debe verificar múltiples permisos', () => {
      const ProtectedComponent = withPermissions(TestComponent, ['read:inscripciones', 'write:inscripciones']);
      render(<ProtectedComponent user={userWithPermissions} />);
      
      expect(screen.getByTestId('test-component')).toBeInTheDocument();
    });
  });

  describe('withConditionalStyling', () => {
    test('debe aplicar estilos base', () => {
      const StyledComponent = withConditionalStyling(TestComponent, {
        base: 'base-class'
      });
      
      const { container } = render(<StyledComponent />);
      expect(container.firstChild).toHaveClass('base-class');
    });

    test('debe aplicar estilos condicionales', () => {
      const StyledComponent = withConditionalStyling(TestComponent, {
        base: 'base-class',
        conditions: [
          {
            check: (props) => props.isActive,
            class: 'active-class'
          },
          {
            check: (props) => props.isDisabled,
            class: 'disabled-class'
          }
        ]
      });
      
      const { container, rerender } = render(<StyledComponent isActive={true} />);
      expect(container.firstChild).toHaveClass('base-class active-class');
      
      rerender(<StyledComponent isActive={false} isDisabled={true} />);
      expect(container.firstChild).toHaveClass('base-class disabled-class');
    });
  });

  describe('withLoading', () => {
    test('debe mostrar loading cuando isLoading es true', () => {
      const LoadingComponent = withLoading(TestComponent);
      render(<LoadingComponent isLoading={true} loadingMessage="Cargando datos..." />);
      
      expect(screen.getByText('Cargando datos...')).toBeInTheDocument();
      expect(screen.queryByTestId('test-component')).not.toBeInTheDocument();
    });

    test('debe renderizar componente cuando isLoading es false', () => {
      const LoadingComponent = withLoading(TestComponent);
      render(<LoadingComponent isLoading={false} />);
      
      expect(screen.getByTestId('test-component')).toBeInTheDocument();
    });

    test('debe usar mensaje de loading por defecto', () => {
      const LoadingComponent = withLoading(TestComponent);
      render(<LoadingComponent isLoading={true} />);
      
      expect(screen.getByText('Cargando...')).toBeInTheDocument();
    });
  });

  describe('withErrorHandling', () => {
    test('debe mostrar error cuando hay error', () => {
      const ErrorComponent = withErrorHandling(TestComponent);
      const error = new Error('Test error message');
      
      render(<ErrorComponent error={error} />);
      
      expect(screen.getByText('Error')).toBeInTheDocument();
      expect(screen.getByText('Test error message')).toBeInTheDocument();
      expect(screen.queryByTestId('test-component')).not.toBeInTheDocument();
    });

    test('debe renderizar componente cuando no hay error', () => {
      const ErrorComponent = withErrorHandling(TestComponent);
      render(<ErrorComponent />);
      
      expect(screen.getByTestId('test-component')).toBeInTheDocument();
    });

    test('debe mostrar botón de reintentar cuando se proporciona onRetry', () => {
      const onRetry = jest.fn();
      const ErrorComponent = withErrorHandling(TestComponent);
      const error = new Error('Test error');
      
      render(<ErrorComponent error={error} onRetry={onRetry} />);
      
      const retryButton = screen.getByText('Reintentar');
      expect(retryButton).toBeInTheDocument();
      
      fireEvent.click(retryButton);
      expect(onRetry).toHaveBeenCalledTimes(1);
    });

    test('debe usar título de error personalizado', () => {
      const ErrorComponent = withErrorHandling(TestComponent, { title: 'Error Personalizado' });
      const error = new Error('Test error');
      
      render(<ErrorComponent error={error} />);
      
      expect(screen.getByText('Error Personalizado')).toBeInTheDocument();
    });
  });

  describe('withMultipleDecorators', () => {
    test('debe aplicar múltiples decoradores en orden', () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      
      // Aplicar decoradores manualmente para verificar el orden
      const LoggedComponent = withLogging(TestComponent, 'TestComponent');
      const EnhancedComponent = withLoading(LoggedComponent);
      
      render(<EnhancedComponent isLoading={true} />);
      
      // Debe mostrar loading (último decorador aplicado)
      expect(screen.getByText('Cargando...')).toBeInTheDocument();
      
      // No debe mostrar el componente base
      expect(screen.queryByTestId('test-component')).not.toBeInTheDocument();
      
      consoleSpy.mockRestore();
    });

    test('debe aplicar decoradores en orden correcto', () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      
      // Aplicar decoradores manualmente para verificar el orden
      const LoggedComponent = withLogging(TestComponent, 'TestComponent');
      const LoadingComponent = withLoading(LoggedComponent);
      const EnhancedComponent = withErrorHandling(LoadingComponent);
      
      // Test con error
      const error = new Error('Test error');
      render(<EnhancedComponent error={error} />);
      
      expect(screen.getByText('Error')).toBeInTheDocument();
      expect(screen.queryByTestId('test-component')).not.toBeInTheDocument();
      
      consoleSpy.mockRestore();
    });
  });
});
