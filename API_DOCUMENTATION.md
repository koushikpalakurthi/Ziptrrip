# API Documentation

## GET All Todos


GET /api/todos


Returns all todos.



## GET Todo By ID


GET /api/todos/:id


Returns a single todo.



## Create Todo


POST /api/todos


Body:

json
{
  "title": "Learn React"
}




## Update Todo


PUT /api/todos/:id


Body:

json
{
  "completed": true
}




## Delete Todo


DELETE /api/todos/:id


Deletes a todo.
