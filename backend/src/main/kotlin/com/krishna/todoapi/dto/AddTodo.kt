package com.krishna.todoapi.dto

import com.krishna.todoapi.entity.TodosEntity

data class AddTodo(
    var title: String,
    var description: String
)

fun AddTodo.toEntity(): TodosEntity {
    val todo = TodosEntity()
    todo.title = title
    todo.description = description
    todo.isComplete = false
    return todo
}