package com.krishna.todoapi.dto

import com.krishna.todoapi.entity.TodosEntity

data class UpdateTodo(
    val title: String,
    val description: String,
    val isComplete: Boolean = false
)

fun UpdateTodo.toEntity(id: Long) : TodosEntity{
    val todo = TodosEntity()
    todo.id = id
    todo.title = this.title
    todo.description = this.description
    todo.isComplete = this.isComplete
    return  todo

}

fun UpdateTodo.toggleTodoEntity(id: Long, status: Boolean) : TodosEntity{
    val todo = TodosEntity()
    todo.id = id
    todo.title = this.title
    todo.description = this.description
    todo.isComplete = status
    return  todo
}