package com.krishna.todoapi.dto

data class Todo(
    val id: Long?,
    var title: String,
    var description: String,
    var isComplete: Boolean =false
)
