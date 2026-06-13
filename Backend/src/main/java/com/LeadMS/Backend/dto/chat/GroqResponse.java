package com.LeadMS.Backend.dto.chat;


import lombok.Data;

import java.util.List;

@Data
public class GroqResponse {
    List<Choice> choices;
}
