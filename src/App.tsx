import { useState } from 'react';
import Swal from 'sweetalert2';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { UserTable } from './components/users/UserTable';
import { UserModal } from './components/users/UserModal';
import { useUsers } from './hooks/useUsers';
import type { User } from './types/user.types';
import 'primeicons/primeicons.css';

function App() {
  const { users, isLoading, isError, createUser, updateUser, deleteUser, isDeleting } = useUsers();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | undefined>(undefined);

  const handleCreate = () => {
    setSelectedUser(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleSubmit = async (user: User) => {
    try {
      if (user.id) {
        await updateUser(user);
        Swal.fire({
          icon: 'success',
          title: 'Actualizado',
          text: 'Usuario actualizado correctamente',
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        await createUser(user);
        Swal.fire({
          icon: 'success',
          title: 'Creado',
          text: 'Usuario creado correctamente',
          timer: 2000,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error instanceof Error ? error.message : 'Hubo un problema',
      });
      throw error;
    }
  };

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: '¿Eliminar usuario?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Eliminar',
      cancelButtonText: 'Cancelar',
    });

    if (result.isConfirmed) {
      try {
        await deleteUser(id);
        Swal.fire({
          icon: 'success',
          title: 'Eliminado',
          text: 'Usuario eliminado',
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error instanceof Error ? error.message : 'No se pudo eliminar',
        });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Cargando...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>No se pudieron cargar los usuarios.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Gestión de Usuarios</h1>
        </div>
        
        <Card>
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-xl font-semibold text-slate-800">Lista de Usuarios</h2>
              <p className="text-sm text-slate-500 mt-1">
                Total: {users.length}
              </p>
            </div>
            <Button onClick={handleCreate}>
              <i className="pi pi-plus mr-2"></i>Nuevo
            </Button>
          </div>

          <UserTable
            users={users}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isDeleting={isDeleting}
          />
        </Card>
      </div>

      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={selectedUser}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default App;
