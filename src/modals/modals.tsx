'use client';

import React from 'react';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { closeModal, isOpenSelector } from '@/modals/store/modal.store';
import { useClickAway } from 'react-use';

export interface DialogTitleProps {
    id: string;
    children?: React.ReactNode;
    onClose: () => void;
    className?: string;
}

export interface BaseModalProps {
    children?: React.ReactNode;
    title?: string;
    popupClassName?: string;
}

export interface ModalAdditionProps {
    handleCloseModal?: (props?: any) => void;
}

export interface ModalsProps extends BaseModalProps, ModalAdditionProps {
    isManualClose?: boolean;
}

const Modals = (props: ModalsProps) => {
    const isOpen = useAppSelector(isOpenSelector);
    const dispatch = useAppDispatch();
    const {
        title,
        handleCloseModal,
        isManualClose = false,
        children,
        popupClassName,
    } = props;
    const ref = React.useRef(null);
    useClickAway(ref, () => dispatch(closeModal()));
  
    const handleClose = () => {
        if (!isManualClose) {
            dispatch(closeModal());
        }
        handleCloseModal?.();
    };

    if (!isOpen) return null;

    return (
        <div className={`contact-form-popup ${popupClassName}`}>
        <div className="overlay"></div>
        <div className="contact-form-popup__container" ref={ref}>
          <div className="contact-form-popup__content">{children}</div>
        </div>
      </div>
    );
};

export default Modals;
