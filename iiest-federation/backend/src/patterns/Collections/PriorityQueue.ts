import { ITaskData } from "../Factory/TaskFactory";

// T must have priorityScore where lower number = higher priority (Min Heap)
export interface IPriorityItem {
    priorityScore: number;
    [key: string]: any;
}

export class PriorityQueue<T extends IPriorityItem> {
    private heap: T[];

    constructor() {
        this.heap = [];
    }

    // Get index calculations
    private getLeftChildIndex(parentIndex: number): number {
        return 2 * parentIndex + 1;
    }
    private getRightChildIndex(parentIndex: number): number {
        return 2 * parentIndex + 2;
    }
    private getParentIndex(childIndex: number): number {
        return Math.floor((childIndex - 1) / 2);
    }

    // Boolean checks
    private hasLeftChild(index: number): boolean {
        return this.getLeftChildIndex(index) < this.heap.length;
    }
    private hasRightChild(index: number): boolean {
        return this.getRightChildIndex(index) < this.heap.length;
    }
    private hasParent(index: number): boolean {
        return this.getParentIndex(index) >= 0;
    }

    // Get nodes
    private leftChild(index: number): T {
        return this.heap[this.getLeftChildIndex(index)];
    }
    private rightChild(index: number): T {
        return this.heap[this.getRightChildIndex(index)];
    }
    private parent(index: number): T {
        return this.heap[this.getParentIndex(index)];
    }

    // Swap Elements
    private swap(indexOne: number, indexTwo: number): void {
        const temp = this.heap[indexOne];
        this.heap[indexOne] = this.heap[indexTwo];
        this.heap[indexTwo] = temp;
    }

    public peek(): T | null {
        if (this.heap.length === 0) return null;
        return this.heap[0];
    }

    public size(): number {
        return this.heap.length;
    }

    public isEmpty(): boolean {
        return this.heap.length === 0;
    }

    // Add Item
    public enqueue(item: T): void {
        this.heap.push(item);
        this.heapifyUp();
    }

    // Remove and return highest priority (Min heap so smallest number)
    public dequeue(): T | null {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop() || null;

        const item = this.heap[0];
        this.heap[0] = this.heap.pop() as T;
        this.heapifyDown();

        return item;
    }

    // Re-organize elements when adding
    private heapifyUp(): void {
        let index = this.heap.length - 1;
        while (
            this.hasParent(index) &&
            this.parent(index).priorityScore > this.heap[index].priorityScore
        ) {
            const parentIndex = this.getParentIndex(index);
            this.swap(parentIndex, index);
            index = parentIndex;
        }
    }

    // Re-organize elements when removing root
    private heapifyDown(): void {
        let index = 0;
        while (this.hasLeftChild(index)) {
            let smallerChildIndex = this.getLeftChildIndex(index);

            if (
                this.hasRightChild(index) &&
                this.rightChild(index).priorityScore < this.leftChild(index).priorityScore
            ) {
                smallerChildIndex = this.getRightChildIndex(index);
            }

            if (this.heap[index].priorityScore < this.heap[smallerChildIndex].priorityScore) {
                break;
            } else {
                this.swap(index, smallerChildIndex);
            }
            index = smallerChildIndex;
        }
    }

    // For testing/viewing without mutation
    public toArray(): T[] {
        // Sort an array safely instead of mutating the heap
        return [...this.heap].sort((a, b) => a.priorityScore - b.priorityScore);
    }
}
