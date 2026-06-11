package com.krishna.todoapi.entity
import com.krishna.todoapi.dto.Todo
import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id

@Entity(name = "Todos")
class TodosEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null
    var title : String = ""
    var description: String  = ""
    @Column(columnDefinition = "BOOLEAN DEFAULT TRUE")
    var isComplete: Boolean = false
}

fun  TodosEntity.toDto(): Todo{
    val todo = Todo(
        id = this.id,
        title = this.title,
        description = this.description,
        isComplete = this.isComplete
    )
    return todo
}