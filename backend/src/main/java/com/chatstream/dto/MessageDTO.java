package com.chatstream.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MessageDTO {
    private String spaceId;
    private String userId;
    private String content;
    private LocalDateTime sentAt;
    private Integer sequenceNumber;
}
