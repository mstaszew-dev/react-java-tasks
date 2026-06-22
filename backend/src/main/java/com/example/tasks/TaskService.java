package com.example.tasks;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;

@Service
public class TaskService {

  private final AtomicLong idSequence = new AtomicLong(1);
  private final List<Task> tasks = new ArrayList<>();

  public TaskService() {
    tasks.add(new Task(idSequence.getAndIncrement(), "Learn React with TypeScript", false));
    tasks.add(new Task(idSequence.getAndIncrement(), "Wire up Spring Boot API", true));
  }

  public List<Task> findAll() {
    return List.copyOf(tasks);
  }

  public Optional<Task> findById(long id) {
    return tasks.stream().filter(task -> task.id() == id).findFirst();
  }

  public Task create(String title) {
    Task task = new Task(idSequence.getAndIncrement(), title.trim(), false);
    tasks.add(task);
    return task;
  }

  public Optional<Task> toggleCompleted(long id) {
    for (int i = 0; i < tasks.size(); i++) {
      Task existing = tasks.get(i);
      if (existing.id() == id) {
        Task updated = new Task(existing.id(), existing.title(), !existing.completed());
        tasks.set(i, updated);
        return Optional.of(updated);
      }
    }
    return Optional.empty();
  }

  public boolean delete(long id) {
    return tasks.removeIf(task -> task.id() == id);
  }
}
