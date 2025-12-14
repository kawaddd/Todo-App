package com.todoapp.repository; // パッケージ宣言を修正

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.todoapp.backend.Todo;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
}
