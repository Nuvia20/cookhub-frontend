import styled from "styled-components";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(51, 29, 35, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
`;

const Dialog = styled.div`
  width: min(100%, 440px);
  background: #fff;
  border-radius: 24px;
  border: 1px solid #f6dfe7;
  box-shadow: 0 24px 60px rgba(170, 104, 123, 0.22);
  overflow: hidden;
`;

const Header = styled.div`
  background: linear-gradient(135deg, #fff4f7, #ffe9f1);
  padding: 1.4rem 1.5rem 1rem;
`;

const Icon = styled.div`
  width: 64px;
  height: 64px;
  margin: 0 auto 0.8rem;
  border-radius: 50%;
  background: #fde8ee;
  color: #d94f70;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
`;

const Title = styled.h3`
  margin: 0;
  text-align: center;
  color: #d94f70;
  font-size: 1.7rem;
  font-family: "Great Vibes", cursive;
`;

const Body = styled.div`
  padding: 1.2rem 1.5rem 1.5rem;
`;

const Message = styled.p`
  margin: 0;
  text-align: center;
  color: #5c4d52;
  font-size: 1.04rem;
  line-height: 1.7;
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.9rem;
  margin-top: 1.3rem;
`;

const Button = styled.button`
  border: none;
  border-radius: 12px;
  padding: 0.8rem 1.2rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-1px);
  }
`;

const CancelButton = styled(Button)`
  background: #f8e3ea;
  color: #7a4657;
`;

const ConfirmButton = styled(Button)`
  background: linear-gradient(135deg, #e55275, #d94f70);
  color: #fff;
  box-shadow: 0 10px 20px rgba(217, 79, 112, 0.18);
`;

function ConfirmDialog({
  open,
  title,
  message,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <Overlay onClick={onCancel}>
      <Dialog onClick={(e) => e.stopPropagation()}>
        <Header>
          <Icon>⚠️</Icon>
          <Title>{title}</Title>
        </Header>

        <Body>
          <Message>{message}</Message>

          <Actions>
            <CancelButton type="button" onClick={onCancel}>
              {cancelText}
            </CancelButton>
            <ConfirmButton type="button" onClick={onConfirm}>
              {confirmText}
            </ConfirmButton>
          </Actions>
        </Body>
      </Dialog>
    </Overlay>
  );
}

export default ConfirmDialog;