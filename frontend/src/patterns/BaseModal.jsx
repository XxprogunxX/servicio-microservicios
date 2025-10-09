import React from 'react';
import { MODAL_TYPES } from './ModalConstants';

// Componente base de Modal
const BaseModal = ({ isOpen, title, message, children, type = 'info' }) => {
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

export default BaseModal;
