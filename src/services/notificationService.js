import memberService from './memberService';

export const notificationService = {
  markNotificationAsRead: (id) => memberService.markNotificationAsRead(id),
  markAllNotificationsAsRead: () => memberService.markAllNotificationsAsRead(),
};

export default notificationService;
