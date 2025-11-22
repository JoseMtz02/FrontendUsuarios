import type { User } from '../../types/user.types';

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

export const UserTable = ({ users, onEdit, onDelete, isDeleting }: UserTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Usuario</th>
            <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">Edad</th>
            <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-4 py-16 text-center">
                <div className="flex flex-col items-center justify-center text-slate-400">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <i className="pi pi-users text-3xl"></i>
                  </div>
                  <p className="text-base font-medium text-slate-600">No hay usuarios registrados</p>
                  <p className="text-sm mt-1">Comienza agregando un nuevo usuario</p>
                </div>
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr 
                key={user.id} 
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {user.userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="font-medium text-slate-900 text-sm">{user.userName}</div>
                  </div>
                </td>
                <td className="px-4 py-4 text-center">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                    {user.age} años
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => onEdit(user)}
                      className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      <i className="pi pi-pencil mr-1.5"></i>Editar
                    </button>
                    <button
                      onClick={() => user.id && onDelete(user.id)}
                      disabled={isDeleting}
                      className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <i className="pi pi-trash mr-1.5"></i>Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
