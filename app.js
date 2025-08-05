
import {
    setSessionToken,
    setUserStatus,
    addRecentPage,
    setUserProfile,
    addToActiveUsers,
    getTTLForStatus
  } from './services/userService.js';
  
  import {
    setupSubscriber,
    sendNotification
  } from './services/notificationService.js';
  
  // Initialize
  setupSubscriber();
  
  // Simulate user activity
  const userId = 1001;
  await setSessionToken(userId, 'abc123xyz');
  await setUserStatus(userId);
  await addRecentPage(userId, '/home');
  await addRecentPage(userId, '/profile');
  await setUserProfile(userId, {
    name: 'Vishu',
    email: 'vishu@example.com',
    age: '25'
  });
  await addToActiveUsers(userId);
  await getTTLForStatus(userId);
  
  // Send notification after delay
  setTimeout(() => {
    sendNotification(`📬 New message for user ${userId}`);
  }, 3000);
  