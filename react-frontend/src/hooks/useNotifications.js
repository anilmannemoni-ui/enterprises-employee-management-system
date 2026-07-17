import { useState, useEffect } from 'react';
import { getUnreadCount } from '../api/notificationApi';

export const useNotifications = () => {
  const [unreadCount, setUnreadCount] = useState(0);
  const fetchCount = async () => {
    try {
      const count = await getUnreadCount();
      setUnreadCount(count?.count || 0);
    } catch (e) { console.error(e); }
  };
  useEffect(() => {
    fetchCount();
    const interval = setInterval(fetchCount, 30000);
    return () => clearInterval(interval);
  }, []);
  return { unreadCount, refreshCount: fetchCount };
};
