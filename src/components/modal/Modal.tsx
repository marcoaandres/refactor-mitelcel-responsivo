import React from 'react';
import { Close } from '../icons';

interface Props {
    isOpen: boolean;
    title: string;
    onClose: () => void;
    children: React.ReactNode;
}
export const Modal = ({isOpen, title, onClose, children}: Props) => {
  return (
    <dialog className="ActionSheetModal" id="paymentInfo-pospago1" open={isOpen}>
      <div className="ActionSheetModal__backdrop"></div>
      <section className="ActionSheetModal__content ActionSheetModal__sm">
        <div className="ActionSheetModal__header">
          <button
            className="button__link button__link--small close-modal modal-close"
            id="paymentInfo-pospago1-close"
          >
            Cerrar{' '}
            <span>
              <div className="iconSVG">
                <Close onClick={onClose}/>
              </div>
            </span>
          </button>
          <p className="ActionSheetModal__header_title">{title}</p>
        </div>
        <div
          className="ActionSheetModal__body"
          id="paymentInfo-pospago1-content"
        >
          <div className="modal__Content_box">
            <div className="PlanPackageRechargeDetail">
              <div className="PlanPackageRechargeDetail__section PlanPackageRechargeDetail__details">
                {children}
              </div>
            </div>{' '}
          </div>
        </div>
      </section>
    </dialog>
  );
};
