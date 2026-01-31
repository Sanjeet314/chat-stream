package com.chatstream.service;

import com.chatstream.dto.SpaceDTO;
import com.chatstream.entity.Space;
import com.chatstream.repository.SpaceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.UUID;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class SpaceService {
    private final SpaceRepository spaceRepository;

    /**
     * Creates a new space with a unique ID
     */
    public SpaceDTO createSpace(String creatorUserId) {
        String spaceId = UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        
        Space space = new Space();
        space.setSpaceId(spaceId);
        space.setCreatorUserId(creatorUserId);
        
        Space savedSpace = spaceRepository.save(space);
        
        return new SpaceDTO(
            savedSpace.getSpaceId(),
            savedSpace.getCreatorUserId(),
            savedSpace.getCreatedAt()
        );
    }

    /**
     * Verify if space exists
     */
    public boolean spaceExists(String spaceId) {
        return spaceRepository.findBySpaceId(spaceId).isPresent();
    }

    /**
     * Get space details
     */
    public Optional<SpaceDTO> getSpace(String spaceId) {
        return spaceRepository.findBySpaceId(spaceId)
            .map(space -> new SpaceDTO(
                space.getSpaceId(),
                space.getCreatorUserId(),
                space.getCreatedAt()
            ));
    }
}
