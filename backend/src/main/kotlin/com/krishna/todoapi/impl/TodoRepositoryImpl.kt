package com.krishna.todoapi.impl

import com.krishna.todoapi.dto.AddTodo
import com.krishna.todoapi.dto.Todo
import com.krishna.todoapi.dto.UpdateTodo
import com.krishna.todoapi.dto.toEntity
import com.krishna.todoapi.entity.TodosEntity
import com.krishna.todoapi.entity.toDto
import com.krishna.todoapi.repository.TodosRepository
import com.krishna.todoapi.services.TodoService
import org.springframework.stereotype.Repository

@Repository
class TodoRepositoryImpl(private var todoService: TodoService): TodosRepository {


    override fun findAll(): List<Todo> {
       val todos =  todoService.findAll().map {  it.toDto() }
        return todos
    }

    override fun createTodo(todo: AddTodo): String {
        val newTodo = todo.toEntity();
        todoService.save(newTodo)
        return  "Todo Created"
    }

    override fun deleteTodo(id: Long): String {
        if(!todoService.existsById(id)){
            return  "Todo Not Found !"
        }
        todoService.deleteById(id)
        return  "Todo Deleted Successfully!"
    }

    override fun updateTodo(id: Long, todo: UpdateTodo): String {
        if(!todoService.existsById(id)){
            return  "Todo Not Found !"
        }
        todoService.save(todo.toEntity(id))
        return  "Todo Update Successfully!"

    }

    override fun toggleTodo(id: Long): String {
        val todo: TodosEntity = todoService.findById(id).orElseThrow{IllegalStateException("Todo Not Found")}
        todo.isComplete = !todo.isComplete


        todoService.save(todo)
        return  "Status Updated Successfully!"


    }

}