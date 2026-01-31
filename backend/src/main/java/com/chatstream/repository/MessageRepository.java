package com.chatstream.repository;

import com.chatstream.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    @Query("SELECT m FROM Message m WHERE m.spaceId = ?1 ORDER BY m.sequenceNumber ASC")
    List<Message> findBySpaceIdOrderBySequenceNumber(String spaceId);

    @Query("SELECT COALESCE(MAX(m.sequenceNumber), 0) FROM Message m WHERE m.spaceId = ?1")
    Integer getMaxSequenceNumber(String spaceId);
}
