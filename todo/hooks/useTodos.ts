import { useReducer } from "react";
import { Todo } from "../types/Todo";

type Action =
    |{ type: 'ADD'; payload: string}
    |{ type: 'DELETE'; payload: number}
    |{ type: 'TOGGLE'; payload: number}

const todoReducer = (state: Todo[], action: Action): Todo[] => {
    switch(action.type){
        case "ADD":
            return [
                ...state,
                {
                    id: state.length + 1,
                    text: action.payload,
                    complete: false
                }
            ]

        case "DELETE":
            return state.filter(todo => todo.id !== action.payload)

        case "TOGGLE":
            return state.map(todo =>
                todo.id === action.payload
                ? { ...todo, complete: !todo.complete}
                : todo
            )

        default:
            return state
    }

}

export const useTodos = () => {
    const [todos, dispatch] = useReducer(todoReducer, [])

    const addTodo = (text: string) => {
        if (!text.trim()) return
        dispatch({ type: 'ADD', payload: text })
    }

    const deleteTodo = (id: number) => {
        dispatch({ type: 'DELETE', payload: id })
    }

    const toggleTodo = (id: number) => {
        dispatch({ type: 'TOGGLE', payload: id })
    }


    return {
        todos,
        addTodo,
        deleteTodo,
        toggleTodo
    }
}