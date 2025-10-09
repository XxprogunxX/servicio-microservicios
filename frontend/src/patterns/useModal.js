import React from 'react';
import { ModalFactory } from './ModalFactory';
import { MODAL_TYPES } from './ModalConstants';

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
