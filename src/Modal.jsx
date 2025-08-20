import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const Modal = ({ children }) => {
  const elRef = useRef(null);
  // one div which represents the modal 
  // we represent the SAME DIV between two renders! 
  // how do we refer to the same div reference? 

  // dom directly = slow code path

  if (!elRef.current) {
    elRef.current = document.createElement('div');
    elRef.current.className = 'modal';
  }

  useEffect(() => {
    const modalRoot = document.getElementById('modal');
    modalRoot.appendChild(elRef.current);
    // created div is inserted into the DOM
    // above has a memory leek
    // if we render and unrender this modal 0 times 
    // modalRoot will have 1000 divs inside it

    // we need to cleanup 
    // return a cleanup function 

    return () => {
      modalRoot.removeChild(elRef.current);
    };
  }, []);

  return createPortal(<div>{children}</div>, elRef.current);
}

export default Modal;