export const StatusBadge: React.FC<{ active: boolean }> = ({ active }) => (
    <span className={`px-3 py-1 inline-flex items-center rounded-full text-sm font-medium ${
      active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
    }`}>
      {active ? '● Activo' : '● Inactivo'}
    </span>
  );