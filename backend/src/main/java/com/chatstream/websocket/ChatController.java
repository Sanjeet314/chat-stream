package com.chatstream.websocket;

import com.chatstream.dto.MessageDTO;
import com.chatstream.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import java.util.Map;

@Controller
@RequiredArgsConstructor
public class ChatController {
    private final MessageService messageService;

    /**
     * Handle incoming chat messages and broadcast to space subscribers
     * Message format: /app/chat/SPACEID
     */
    @MessageMapping("/chat/{spaceId}")
    @SendTo("/topic/{spaceId}")
    public MessageDTO handleChatMessage(
            @DestinationVariable String spaceId,
            Map<String, String> payload) {
        
        String userId = payload.get("userId");
        String content = payload.get("content");

        // Send message and it will be broadcast to all subscribers of this space
        return messageService.sendMessage(spaceId, userId, content);
    }
}
