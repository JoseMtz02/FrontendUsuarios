import { useState, useEffect } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import type { User } from '../../types/user.types';

interface UserFormProps {
  user?: User;
  onSubmit: (user: User) => Promise<void>;
  onCancel: () => void;
}

export const UserForm = ({ user, onSubmit, onCancel }: UserFormProps) => {
  const [userName, setUserName] = useState('');
  const [age, setAge] = useState(0);
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setUserName(user.userName);
      setAge(user.age);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await onSubmit({
        ...(user?.id && { id: user.id }),
        userName,
        age,
        ...(password && { password }),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Usuario"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        required
      />

      <Input
        label="Edad"
        type="number"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
        required
      />

      <Input
        label={user ? "Contraseña (opcional)" : "Contraseña"}
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required={!user}
      />

      <div className="flex gap-3 justify-end mt-4 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : user ? 'Actualizar' : 'Crear'}
        </Button>
      </div>
    </form>
  );
};
