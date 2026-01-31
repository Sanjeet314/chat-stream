package com.chatstream.service;

import com.chatstream.dto.MessageDTO;
import com.chatstream.entity.Message;
import com.chatstream.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MessageService {
    private final MessageRepository messageRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final SimpMessagingTemplate simpMessagingTemplate;

    /**
     * Send a message to a space
     */
    public MessageDTO sendMessage(String spaceId, String userId, String content) {
        // Get next sequence number
        Integer maxSeq = messageRepository.getMaxSequenceNumber(spaceId);
        Integer nextSeq = (maxSeq == null ? 0 : maxSeq) + 1;

        Message message = new Message();
        message.setSpaceId(spaceId);
        message.setUserId(userId);
        message.setContent(content);
        message.setSequenceNumber(nextSeq);
        message.setSentAt(LocalDateTime.now());

        Message savedMessage = messageRepository.save(message);

        // Publish to Kafka for real-time streaming
        String kafkaTopic = "space-" + spaceId;
        kafkaTemplate.send(kafkaTopic, buildKafkaMessage(savedMessage));

        // Also push to WebSocket topic so connected UI clients get immediate updates
        try {
            simpMessagingTemplate.convertAndSend("/topic/" + spaceId, toDTO(savedMessage));
        } catch (Exception e) {
            // Log and continue — WebSocket delivery should not break message persistence
            System.err.println("Failed to send websocket update: " + e.getMessage());
        }

        return toDTO(savedMessage);
    }

    /**
     * Get all messages for a space (for timeline)
     */
    public List<MessageDTO> getSpaceMessages(String spaceId) {
        return messageRepository.findBySpaceIdOrderBySequenceNumber(spaceId)
            .stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }

    /**
     * Get paginated messages for timeline
     */
    public List<MessageDTO> getSpaceMessagesFromSequence(String spaceId, Integer startSeq, Integer limit) {
        List<Message> all = messageRepository.findBySpaceIdOrderBySequenceNumber(spaceId);
        return all.stream()
            .filter(m -> m.getSequenceNumber() >= startSeq)
            .limit(limit)
            .map(this::toDTO)
            .collect(Collectors.toList());
    }

    /**
     * Get total message count for a space
     */
    public Integer getMessageCount(String spaceId) {
        return messageRepository.findBySpaceIdOrderBySequenceNumber(spaceId).size();
    }

    private MessageDTO toDTO(Message message) {
        return new MessageDTO(
            message.getSpaceId(),
            message.getUserId(),
            message.getContent(),
            message.getSentAt(),
            message.getSequenceNumber()
        );
    }

    private String buildKafkaMessage(Message message) {
        return String.format("%d|%s|%s|%s|%s",
            message.getSequenceNumber(),
            message.getUserId(),
            message.getContent(),
            message.getSentAt(),
            message.getSpaceId()
        );
    }
}
