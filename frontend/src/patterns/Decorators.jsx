import React, { useEffect } from 'react';

// Decorator para logging de componentes
export const withLogging = (WrappedComponent, componentName) => {
  return function LoggedComponent(props) {
    useEffect(() => {
      console.log(`[${componentName}] Componente montado`);
      return () => {
        console.log(`[${componentName}] Componente desmontado`);
      };
    }, []);

    useEffect(() => {
      console.log(`[${componentName}] Props actualizadas:`, props);
    });

    return <WrappedComponent {...props} />;
  };
};

// Decorator para control de permisos
export const withPermissions = (WrappedComponent, requiredPermissions = []) => {
  return function ProtectedComponent(props) {
    const { user } = props;
    
    const hasPermission = (permission) => {
      if (!user || !user.permissions) return false;
      return user.permissions.includes(permission);
    };

    const hasAllPermissions = requiredPermissions.every(permission => 
      hasPermission(permission)
    );

    if (!hasAllPermissions) {
      return (
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <i className="fas fa-exclamation-triangle text-yellow-400"></i>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Acceso Restringido
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>No tienes permisos para acceder a esta funcionalidad.</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };
};

// Decorator para estilos condicionales
export const withConditionalStyling = (WrappedComponent, styleConfig) => {
  return function StyledComponent(props) {
    const getConditionalClasses = () => {
      let classes = styleConfig.base || '';
      
      if (styleConfig.conditions) {
        styleConfig.conditions.forEach(condition => {
          if (condition.check(props)) {
            classes += ` ${condition.class}`;
          }
        });
      }
      
      return classes;
    };

    const conditionalClasses = getConditionalClasses();
    
    return (
      <div className={conditionalClasses}>
        <WrappedComponent {...props} />
      </div>
    );
  };
};

// Decorator para loading states
// eslint-disable-next-line no-unused-vars
export const withLoading = (WrappedComponent) => {
  return function LoadingComponent(props) {
    const { isLoading, loadingMessage = 'Cargando...', ...otherProps } = props;
    
    if (isLoading) {
      return (
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">{loadingMessage}</p>
          </div>
        </div>
      );
    }
    
    return <WrappedComponent {...otherProps} />;
  };
};

// Decorator para error handling
export const withErrorHandling = (WrappedComponent, errorConfig = {}) => {
  return function ErrorHandledComponent(props) {
    const { error, onRetry, ...otherProps } = props;
    
    if (error) {
      return (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <i className="fas fa-exclamation-circle text-red-400"></i>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                {errorConfig.title || 'Error'}
              </h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error.message || error}</p>
              </div>
              {onRetry && (
                <div className="mt-4">
                  <button
                    onClick={onRetry}
                    className="bg-red-100 text-red-800 px-3 py-1 rounded-md text-sm hover:bg-red-200"
                  >
                    Reintentar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    return <WrappedComponent {...otherProps} />;
  };
};

// Decorator compuesto que combina múltiples decoradores
export const withMultipleDecorators = (...decorators) => {
  return (WrappedComponent) => {
    return decorators.reduceRight((acc, decorator) => {
      return decorator(acc);
    }, WrappedComponent);
  };
};

// Ejemplo de uso: Componente con múltiples decoradores
export const createEnhancedComponent = (BaseComponent, componentName) => {
  return withMultipleDecorators(
    withLogging(BaseComponent, componentName),
    withLoading,
    withErrorHandling
  );
};
