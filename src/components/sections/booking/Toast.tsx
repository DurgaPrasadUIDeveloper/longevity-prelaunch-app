'use client';

interface ToastProps {
  message: string;
  show: boolean;
  /** At the top of the screen (checkout). */
  top: boolean;
  /** Hide "View your visit". */
  hideAction: boolean;
  onView: () => void;
}

/** The status message at the bottom (or top, at checkout), with "View your visit". */
export function Toast({ message, show, top, hideAction, onView }: ToastProps) {
  return (
    <div className={`toast${top ? ' toast-top' : ''}${show ? ' show' : ''}`} role="status">
      <span>{message}</span>
      <button type="button" hidden={hideAction} onClick={onView}>
        View your visit
      </button>
    </div>
  );
}
