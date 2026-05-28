export const OPEN_CONTACT_MODAL = 'open-contact-modal';

export const openContactModal = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_CONTACT_MODAL));
  }
};
