import { create } from 'zustand'

interface Task {
    done: boolean,
    text: string
}

interface ITask {
    arr: Task[]
    addTask: (text: string) => void
    setDone: (index: number) => void
    Delete: (index: number) => void
    updateTask: (index: number, text: string) => void
}

const useTasks = create<ITask>((set, get) => ({
    arr: [],
    addTask: (text) => set((state) => ({ arr: [...state.arr, { done: false, text }] })),
    setDone: (index) => set((state) => ({ arr: state.arr.map((el, i) => i == index ? { ...el, done: !el.done } : el) })),
    Delete: (index) => set((state) => ({ arr: state.arr.filter((_, i) => i !== index )})),
    updateTask: (index, text) => set((state) => ({ arr: state.arr.map((el, i) => i == index ? { ...el, text } : el )}))
}))

export default useTasks