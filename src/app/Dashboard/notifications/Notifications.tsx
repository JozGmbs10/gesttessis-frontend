
import { useState, useRef, useEffect } from 'react';
import { Bell } from 'lucide-react';

const NotificationsPopover = () => {
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      user: "Intermediario",
      userImage: "/api/placeholder/32/32",
      action: "comentó en",
      target: "Negociación #12345",
      time: "2 horas",
      message: "Se ha actualizado el estado de la negociación",
      read: false
    },
    {
      id: 2,
      user: "Sistema",
      userImage: "/api/placeholder/32/32",
      action: "actualizó",
      target: "Estado de Negociación",
      time: "3 horas",
      message: "Nueva negociación asignada",
      read: false
    }
  ]);


  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Función para marcar una notificación individual como leída
  const handleMarkAsRead = (notificationId: number) => {
    setNotifications(prevNotifications =>
      prevNotifications.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // Función para marcar todas las notificaciones como leídas
  const handleMarkAllAsRead = () => {
    setNotifications(prevNotifications =>
      prevNotifications.map(notification => ({
        ...notification,
        read: true
      }))
    );
  };

  return (
    <div className="relative" ref={popoverRef}>
      {/* Botón de notificaciones con contador */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-white hover:bg-white/10 rounded-full transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>


      {isOpen && (
        <div className="fixed md:absolute inset-x-0 md:right-0 md:left-auto top-16 md:top-12 mx-auto md:mx-0 w-[95%] md:w-96 bg-gray-50 md:bg-white rounded-lg shadow-lg z-50 max-h-[80vh] md:max-h-[600px] overflow-hidden">

          <div className="sticky top-0 bg-white shadow-sm p-4 z-10">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Notificaciones</h3>
              {unreadCount > 0 && (
                <span className="text-sm font-medium text-blue-600">
                  {unreadCount} {unreadCount === 1 ? 'nueva' : 'nuevas'}
                </span>
              )}
            </div>
          </div>


          <div className="overflow-y-auto p-4 space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow ${!notification.read ? 'border-l-4 border-blue-500' : ''
                  }`}
                onClick={() => !notification.read && handleMarkAsRead(notification.id)}
              >
                <div className="p-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <img
                      src={notification.userImage}
                      alt={notification.user}
                      className="w-8 h-8 rounded-full bg-gray-200"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {notification.user}
                      </p>
                      <p className="text-xs text-gray-500">
                        hace {notification.time}
                      </p>
                    </div>
                    {!notification.read && (
                      <span className="w-2 h-2 bg-blue-600 rounded-full" />
                    )}
                  </div>

                  <div className="ml-11">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">{notification.action}</span>
                      {" "}{notification.target}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      {notification.message}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>


          <div className="sticky bottom-0 bg-white p-4 flex justify-between items-center">
            <button
              className="px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 bg-gray-900/5 rounded-lg transition-colors"
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0}
            >
              Marcar todo como leído
            </button>
            <button
              className="px-4 py-2 text-sm text-gray-500 hover:bg-blue-100 bg-gray-900/5 rounded-lg transition-colors"
              onClick={() => console.log('Ver todas')}
            >
              Ver todas
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationsPopover;
