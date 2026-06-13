package com.LeadMS.Backend.chat;

import com.LeadMS.Backend.dto.chat.ChatRequest;
import com.LeadMS.Backend.dto.chat.ChatResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {
    private final ChatService chatService;

    @PostMapping
    public ChatResponse chat(@RequestBody ChatRequest request) {
        String response = chatService.ask(request.getMessage());
        return new ChatResponse(response);
    }
}
