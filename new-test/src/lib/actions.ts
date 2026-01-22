'use server';

import { db } from '@/lib/db';
import { todos } from '@/lib/schema';
import { eq, and } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { auth } from '@clerk/nextjs/server';

export async function getTodos() {
  const { userId } = await auth();
  if (!userId) {
    throw new Error('Unauthorized');
  }

  const userTodos = await db.select().from(todos).where(eq(todos.userId, userId));
  return userTodos;
}

export async function createTodo(formData: FormData) {
  const { userId } = await auth();
  if (!userId) {
    throw new Error('Unauthorized');
  }

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const dueDate = formData.get('dueDate') as string;

  if (!title) {
    throw new Error('Title is required');
  }

  await db.insert(todos).values({
    title,
    description: description || null,
    dueDate: dueDate ? new Date(dueDate) : null,
    userId,
  });

  revalidatePath('/todos');
}

export async function updateTodo(id: number, formData: FormData) {
  const { userId } = await auth();
  if (!userId) {
    throw new Error('Unauthorized');
  }

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const dueDate = formData.get('dueDate') as string;
  const completed = formData.get('completed') === 'true';

  await db
    .update(todos)
    .set({
      title,
      description: description || null,
      dueDate: dueDate ? new Date(dueDate) : null,
      completed,
      updatedAt: new Date(),
    })
.where(and(eq(todos.id, id), eq(todos.userId, userId)));

  revalidatePath('/todos');
}

export async function deleteTodo(id: number) {
  const { userId } = await auth();
  if (!userId) {
    throw new Error('Unauthorized');
  }

  await db.delete(todos).where(and(eq(todos.id, id), eq(todos.userId, userId)));
  revalidatePath('/todos');
}

export async function toggleTodo(id: number) {
  const { userId } = await auth();
  if (!userId) {
    throw new Error('Unauthorized');
  }

  const todo = await db.select().from(todos).where(and(eq(todos.id, id), eq(todos.userId, userId))).limit(1);
  
  if (todo.length === 0) {
    throw new Error('Todo not found');
  }

  await db
    .update(todos)
    .set({
      completed: !todo[0].completed,
      updatedAt: new Date(),
    })
    .where(eq(todos.id, id));

  revalidatePath('/todos');
}