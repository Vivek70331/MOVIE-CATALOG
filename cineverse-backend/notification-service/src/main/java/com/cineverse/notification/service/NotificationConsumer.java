package com.cineverse.notification.service;

import com.cineverse.notification.config.RabbitMQConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
public class NotificationConsumer {

    private static final Logger logger = LoggerFactory.getLogger(NotificationConsumer.class);

    @RabbitListener(queues = RabbitMQConfig.QUEUE_NAME)
    public void consumeMessage(String message) {
        logger.info("Received message from booking service: {}", message);
        // Add actual notification logic here (e.g. Email/SMS sending)
        logger.info("Notification sent successfully!");
    }
}
