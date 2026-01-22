'use client';

import { Todo } from '@/lib/schema';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { createTodo, updateTodo } from '@/lib/actions';
import { useState } from 'react';
import { Calendar } from 'lucide-react';

interface TodoFormProps {
  todo?: Todo;
  onCancel: () => void;
  onSuccess: () => void;
}

export default function TodoForm({ todo, onCancel, onSuccess }: TodoFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      if (todo) {
        await updateTodo(todo.id, formData);
      } else {
        await createTodo(formData);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving todo:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{todo ? 'Edit Todo' : 'Add New Todo'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              name="title"
              type="text"
              defaultValue={todo?.title || ''}
              placeholder="Enter todo title"
              required
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              name="description"
              type="text"
              defaultValue={todo?.description || ''}
              placeholder="Enter description (optional)"
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="dueDate">Due Date</Label>
            <div className="relative">
              <Input
                id="dueDate"
                name="dueDate"
                type="date"
                defaultValue={todo?.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : ''}
                className="mt-1"
              />
              <Calendar className="absolute right-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {todo && (
            <div>
              <Label htmlFor="completed">Status</Label>
              <select
                id="completed"
                name="completed"
                defaultValue={todo.completed.toString()}
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="false">Pending</option>
                <option value="true">Completed</option>
              </select>
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? 'Saving...' : (todo ? 'Update Todo' : 'Add Todo')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}