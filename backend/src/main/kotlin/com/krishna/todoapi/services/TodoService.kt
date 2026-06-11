package com.krishna.todoapi.services

import com.krishna.todoapi.entity.TodosEntity
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Service

@Service
interface TodoService : JpaRepository<TodosEntity, Long> {



}