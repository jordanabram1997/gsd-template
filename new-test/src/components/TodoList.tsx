'use client';

import { Todo } from '@/lib/schema';
import { getTodos } from '@/lib/actions';
import { useQuery } from '@tanstack/react-query';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function TodoList() {
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [showForm, setShowForm] = useState(false);

  const {
    data: todos = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
  });

  const handleAddTodo = () => {
    setEditingTodo(null);
    setShowForm(true);
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingTodo(null);
    refetch();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingTodo(null);
  };

  if (error) {
    return (
      <Card className="w-full">
        <CardContent className="pt-6">
          <div className="text-center text-red-500">
            Error loading todos. Please try again.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {showForm ? (
        <TodoForm
          todo={editingTodo || undefined}
          onCancel={handleFormCancel}
          onSuccess={handleFormSuccess}
        />
      ) : (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>My Todos</CardTitle>
              <Button onClick={handleAddTodo} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Todo
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : todos.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No todos yet. Create your first todo!
              </div>
            ) : (
              <div className="space-y-3">
                {todos.map((todo: Todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onEdit={handleEditTodo}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}