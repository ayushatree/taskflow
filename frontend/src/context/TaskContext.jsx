import React, { createContext, useContext, useReducer, useCallback } from 'react';
import api from '../api';

const TaskContext = createContext(null);

const initialState = {
  tasks: [],
  isLoading: false,
  error: null,
  filter: 'all',
};

function taskReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload, error: null };
    case 'SET_ERROR':
      return { ...state, isLoading: false, error: action.payload };
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, isLoading: false, error: null };
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) => (t._id === action.payload._id ? action.payload : t)),
      };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((t) => t._id !== action.payload) };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'CLEAR_TASKS':
      return initialState;
    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const { data } = await api.get('/tasks');
      dispatch({ type: 'SET_TASKS', payload: data.tasks });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.response?.data?.message || 'Failed to load tasks' });
    }
  }, []);

  const createTask = async (taskData) => {
    const { data } = await api.post('/tasks', taskData);
    dispatch({ type: 'ADD_TASK', payload: data.task });
    return data.task;
  };

  const updateTask = async (id, taskData) => {
    const { data } = await api.put(`/tasks/${id}`, taskData);
    dispatch({ type: 'UPDATE_TASK', payload: data.task });
    return data.task;
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const setFilter = (filter) => dispatch({ type: 'SET_FILTER', payload: filter });
  const clearTasks = () => dispatch({ type: 'CLEAR_TASKS' });

  const filteredTasks =
    state.filter === 'all'
      ? state.tasks
      : state.tasks.filter((t) => t.status === state.filter);

  return (
    <TaskContext.Provider
      value={{ ...state, filteredTasks, fetchTasks, createTask, updateTask, deleteTask, setFilter, clearTasks }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
};
