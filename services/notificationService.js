import Redis from "ioredis";

const subscriber = new Redis();
const publisher = new Redis();

export const setupSubscriber = () => {
  subscriber.subscribe("notification");
  subscriber.on("message", (channel, message) => {
    console.log(`Notification on [${channel}]: ${message}`);
  });
};

export const sendNotification = (message) => {
  publisher.publish("notification", message);
  console.log("notification " + message);
};