import React from 'react';

// Tipos de modales disponibles
export const MODAL_TYPES = {
  CONFIRMATION: 'confirmation',
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info'
};

// Componente base de Modal
const BaseModal = ({ isOpen, onClose, title, message, children, type = 'info' }) => {
  if (!isOpen) return null;

  const getTypeStyles = () => {
    switch (type) {
      case MODAL_TYPES.SUCCESS:
        return {
          icon: 'fas fa-check-circle text-green-500',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200'
        };
      case MODAL_TYPES.ERROR:
        return {
          icon: 'fas fa-exclamation-circle text-red-500',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200'
        };
      case MODAL_TYPES.CONFIRMATION:
        return {
          icon: 'fas fa-question-circle text-blue-500',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200'
        };
      default:
        return {
          icon: 'fas fa-info-circle text-blue-500',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200'
        };
    }
  };

  const styles = getTypeStyles();

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className={`mt-3 text-center border-l-4 ${styles.bgColor} ${styles.borderColor} p-4`}>
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4">
            <i className={`${styles.icon} text-4xl`}></i>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
          <div className="mt-2 px-7 py-3">
            <p className="text-sm text-gray-500">{message}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

// Factory Method para crear modales
export class ModalFactory {
  static createModal(type, props) {
    const { isOpen, onClose, title, message, onConfirm, onCancel } = props;

    switch (type) {
      case MODAL_TYPES.CONFIRMATION:
        return (
          <BaseModal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            message={message}
            type={type}
          >
            <div className="flex justify-center space-x-4 mt-4">
              <button
                onClick={onCancel || onClose}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
              >
                Cancelar
              </button>
              <button
                onClick={onConfirm}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Confirmar
              </button>
            </div>
          </BaseModal>
        );

      case MODAL_TYPES.SUCCESS:
        return (
          <BaseModal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            message={message}
            type={type}
          >
            <div className="flex justify-center mt-4">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Entendido
              </button>
            </div>
          </BaseModal>
        );

      case MODAL_TYPES.ERROR:
        return (
          <BaseModal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            message={message}
            type={type}
          >
            <div className="flex justify-center mt-4">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Cerrar
              </button>
            </div>
          </BaseModal>
        );

      case MODAL_TYPES.INFO:
        return (
          <BaseModal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            message={message}
            type={type}
          >
            <div className="flex justify-center mt-4">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Entendido
              </button>
            </div>
          </BaseModal>
        );

      default:
        throw new Error(`Tipo de modal no soportado: ${type}`);
    }
  }
}

// Hook personalizado para usar modales fácilmente
export const useModal = () => {
  const [modalState, setModalState] = React.useState({
    isOpen: false,
    type: MODAL_TYPES.INFO,
    title: '',
    message: '',
    onConfirm: null,
    onCancel: null
  });

  const showModal = (type, title, message, onConfirm = null, onCancel = null) => {
    setModalState({
      isOpen: true,
      type,
      title,
      message,
      onConfirm,
      onCancel
    });
  };

  const hideModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  const ModalComponent = () => {
    return ModalFactory.createModal(modalState.type, {
      ...modalState,
      onClose: hideModal
    });
  };

  return {
    showModal,
    hideModal,
    ModalComponent,
    MODAL_TYPES
  };
};
