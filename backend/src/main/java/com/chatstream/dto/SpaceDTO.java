package com.chatstream.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SpaceDTO {
    private String spaceId;
    private String creatorUserId;
    private LocalDateTime createdAt;
}
