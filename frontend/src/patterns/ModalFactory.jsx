import React from 'react';
import BaseModal from './BaseModal';
import { MODAL_TYPES } from './ModalConstants';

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

