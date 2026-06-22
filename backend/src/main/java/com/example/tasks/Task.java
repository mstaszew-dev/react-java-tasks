package com.example.tasks;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record Task(
    long id,
    @NotBlank @Size(max = 200) String title,
    boolean completed) {}
