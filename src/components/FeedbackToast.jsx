import styled from "styled-components";

const Toast = styled.div`
  position: fixed;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 1200;
  width: min(92vw, 360px);
  border-radius: 14px;
  padding: 0.9rem 1rem;
  box-shadow: 0 16px 28px rgba(60, 32, 40, 0.2);
  border: 1px solid transparent;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  font-family: "Quicksand", sans-serif;
  font-weight: 700;
`;

const ToastText = styled.p`
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.4;
`;

const CloseButton = styled.button`
  border: none;
  background: transparent;
  color: inherit;
  font-size: 1.1rem;
  line-height: 1;
  cursor: pointer;
  padding: 0;
`;

function FeedbackToast({ open, message, type = "success", onClose }) {
  if (!open || !message) return null;

  const styles =
    type === "error"
      ? {
          background: "linear-gradient(135deg, #e95a7b, #d63f63)",
          borderColor: "#f4b8c8",
        }
      : {
          background: "linear-gradient(135deg, #5bb98c, #3aa475)",
          borderColor: "#b8e6cf",
        };

  return (
    <Toast style={styles} role="status" aria-live="polite">
      <ToastText>{message}</ToastText>
      <CloseButton type="button" onClick={onClose} aria-label="Cerrar mensaje">
        ×
      </CloseButton>
    </Toast>
  );
}

export default FeedbackToast;