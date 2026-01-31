package com.chatstream.controller;

import com.chatstream.dto.SpaceDTO;
import com.chatstream.service.SpaceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;
import java.util.Map;

@RestController
@RequestMapping("/api/space")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class SpaceController {
    private final SpaceService spaceService;

    /**
     * Create a new space
     */
    @PostMapping("/create")
    public ResponseEntity<?> createSpace() {
        // Generate a unique creator user ID
        String creatorUserId = UUID.randomUUID().toString().substring(0, 12);
        
        SpaceDTO space = spaceService.createSpace(creatorUserId);
        
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
            "spaceId", space.getSpaceId(),
            "creatorUserId", creatorUserId,
            "createdAt", space.getCreatedAt(),
            "message", "Space created successfully"
        ));
    }

    /**
     * Verify if space exists (for joining)
     */
    @GetMapping("/verify/{spaceId}")
    public ResponseEntity<?> verifySpace(@PathVariable String spaceId) {
        if (spaceService.spaceExists(spaceId)) {
            return ResponseEntity.ok(Map.of(
                "exists", true,
                "message", "Space found"
            ));
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of(
            "exists", false,
            "message", "Space not found"
        ));
    }

    /**
     * Get space details
     */
    @GetMapping("/{spaceId}")
    public ResponseEntity<?> getSpace(@PathVariable String spaceId) {
        if (!spaceService.spaceExists(spaceId)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("message", "Space not found"));
        }
        return spaceService.getSpace(spaceId)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Join a space (generate or accept user ID)
     */
    @PostMapping("/join/{spaceId}")
    public ResponseEntity<?> joinSpace(@PathVariable String spaceId, @RequestBody(required = false) Map<String, String> body) {
        if (!spaceService.spaceExists(spaceId)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("message", "Space not found"));
        }

        String userId;
        if (body != null && body.containsKey("userId") && !body.get("userId").isEmpty()) {
            // User provided custom ID (for impersonation)
            userId = body.get("userId");
        } else {
            // Generate random user ID
            userId = UUID.randomUUID().toString().substring(0, 12);
        }

        return ResponseEntity.ok(Map.of(
            "spaceId", spaceId,
            "userId", userId,
            "message", "Successfully joined space"
        ));
    }
}
