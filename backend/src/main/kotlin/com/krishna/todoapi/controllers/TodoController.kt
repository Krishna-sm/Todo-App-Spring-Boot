package com.krishna.todoapi.controllers

import com.krishna.todoapi.dto.AddTodo
import com.krishna.todoapi.dto.Todo
import com.krishna.todoapi.dto.UpdateTodo
import com.krishna.todoapi.repository.TodosRepository
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.DeleteMapping
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PatchMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.PutMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController


@RestController
@RequestMapping("/todos")
class TodoController(private  val todosRepository: TodosRepository) {



    @GetMapping("/")
    fun getAllTodos() : ResponseEntity<List<Todo>>{
        return ResponseEntity.status(HttpStatus.OK).body(todosRepository.findAll());
    }


    @PostMapping("/")
    fun createTodo(@RequestBody todo: AddTodo): ResponseEntity<String> {
        return ResponseEntity.status(HttpStatus.CREATED).body(todosRepository.createTodo(todo))
    }

    @DeleteMapping("/{id}")
    fun deleteTodo(@PathVariable id: Long) : ResponseEntity<String>{
        return ResponseEntity.status(HttpStatus.OK).body(todosRepository.deleteTodo(id))
    }

    @PutMapping("/{id}")
    fun updateTodo(@PathVariable id: Long, @RequestBody todo: UpdateTodo) : ResponseEntity<String>{
        return ResponseEntity.status(HttpStatus.OK).body(todosRepository.updateTodo(id,todo))
    }

    @PatchMapping("/{id}")
    fun toggleTodo(@PathVariable id: Long) : ResponseEntity<String>{
        return ResponseEntity.status(HttpStatus.OK).body(todosRepository.toggleTodo(id))
    }

}