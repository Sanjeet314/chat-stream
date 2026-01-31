package com.chatstream.controller;

import com.chatstream.dto.MessageDTO;
import com.chatstream.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/message")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class MessageController {
    private final MessageService messageService;

    /**
     * Send a message to a space
     */
    @PostMapping("/send")
    public ResponseEntity<?> sendMessage(@RequestBody Map<String, String> payload) {
        String spaceId = payload.get("spaceId");
        String userId = payload.get("userId");
        String content = payload.get("content");

        if (spaceId == null || userId == null || content == null) {
            return ResponseEntity.badRequest()
                .body(Map.of("message", "Missing required fields"));
        }

        MessageDTO message = messageService.sendMessage(spaceId, userId, content);
        return ResponseEntity.status(HttpStatus.CREATED).body(message);
    }

    /**
     * Get all messages for a space
     */
    @GetMapping("/space/{spaceId}")
    public ResponseEntity<?> getSpaceMessages(@PathVariable String spaceId) {
        List<MessageDTO> messages = messageService.getSpaceMessages(spaceId);
        return ResponseEntity.ok(Map.of(
            "spaceId", spaceId,
            "messageCount", messages.size(),
            "messages", messages
        ));
    }

    /**
     * Get paginated messages starting from a sequence number
     */
    @GetMapping("/space/{spaceId}/from/{startSeq}")
    public ResponseEntity<?> getMessagesFromSequence(
            @PathVariable String spaceId,
            @PathVariable Integer startSeq,
            @RequestParam(defaultValue = "50") Integer limit) {
        List<MessageDTO> messages = messageService.getSpaceMessagesFromSequence(spaceId, startSeq, limit);
        return ResponseEntity.ok(Map.of(
            "spaceId", spaceId,
            "startSeq", startSeq,
            "limit", limit,
            "messages", messages
        ));
    }

    /**
     * Get total message count for timeline progress
     */
    @GetMapping("/space/{spaceId}/count")
    public ResponseEntity<?> getMessageCount(@PathVariable String spaceId) {
        Integer count = messageService.getMessageCount(spaceId);
        return ResponseEntity.ok(Map.of(
            "spaceId", spaceId,
            "totalMessages", count
        ));
    }
}
