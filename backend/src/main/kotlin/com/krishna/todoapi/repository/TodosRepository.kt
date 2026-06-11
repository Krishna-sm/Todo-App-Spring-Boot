package com.krishna.todoapi.repository

import com.krishna.todoapi.dto.AddTodo
import com.krishna.todoapi.dto.Todo
import com.krishna.todoapi.dto.UpdateTodo


interface TodosRepository {

    fun findAll(): List<Todo>
    fun createTodo(todo: AddTodo): String
    fun deleteTodo(id: Long) : String
    fun updateTodo(id: Long,todo: UpdateTodo): String
    fun toggleTodo(id: Long): String
}