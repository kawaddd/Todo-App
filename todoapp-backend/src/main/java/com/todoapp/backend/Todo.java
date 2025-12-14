package com.todoapp.backend; // パッケージ宣言を修正

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.Table;
import lombok.Data; // Lombokのimport
// import lombok.NoArgsConstructor; // これを使う代わりに明示的なコンストラクタを追加

import java.time.LocalDateTime;

@Entity
@Table(name = "todos")
@Data
// @NoArgsConstructor // これをコメントアウトして、手動でコンストラクタを追加する
public class Todo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "completed")
    private boolean completed = false;

    // Hibernateが必要とする引数なしのデフォルトコンストラクタを明示的に追加
    public Todo() {
    }

    public Todo(String title) {
        this.title = title;
        this.createdAt = LocalDateTime.now();
    }
}
