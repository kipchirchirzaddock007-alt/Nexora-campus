// Simple toast notification utility
export const toast = (notification: {
  title?: string;
  description: string;
  type: "success" | "error" | "info";
}) => {
  // Create a simple notification event
  const event = new CustomEvent("toast", { detail: notification });
  window.dispatchEvent(event);
  
  // Also log for debugging
  console.log(`[${notification.type.toUpperCase()}]`, notification.description);
};
