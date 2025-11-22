import { Modal } from '../ui/Modal';
import { UserForm } from './UserForm';
import type { User } from '../../types/user.types';

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: User;
  onSubmit: (user: User) => Promise<void>;
}

export const UserModal = ({ isOpen, onClose, user, onSubmit }: UserModalProps) => {
  const handleSubmit = async (userData: User) => {
    await onSubmit(userData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={user ? 'Editar' : 'Crear Usuario'}>
      <UserForm user={user} onSubmit={handleSubmit} onCancel={onClose} />
    </Modal>
  );
};
