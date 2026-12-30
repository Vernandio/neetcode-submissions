class MyCircularQueue {
    /**
     * @param {number} k
     */
    
    private q: number[]; 
    private max: number;
    constructor(k: number) {
        this.q = new Array;
        this.max = k; 
    }

    /**
     * @param {number} value
     * @return {boolean}
     */
    enQueue(value: number): boolean {
        if(this.q.length == this.max) return false;
        this.q.push(value);
        return true;
    }

    /**
     * @return {boolean}
     */
    deQueue(): boolean {
        if(this.q.length == 0) return false;
        this.q.shift()
        return true;
    }

    /**
     * @return {number}
     */
    Front(): number {
        if(this.q.length == 0) return -1;
        return this.q[0]
    }

    /**
     * @return {number}
     */
    Rear(): number {
        if(this.q.length == 0) return -1;
        return this.q[this.q.length-1]
    }

    /**
     * @return {boolean}
     */
    isEmpty(): boolean {
        return this.q.length == 0 ? true : false
    }

    /**
     * @return {boolean}
     */
    isFull(): boolean {
        return this.q.length == this.max ? true : false
    }
}

/**
 * Your MyCircularQueue object will be instantiated and called as such:
 * var obj = new MyCircularQueue(k)
 * var param_1 = obj.enQueue(value)
 * var param_2 = obj.deQueue()
 * var param_3 = obj.Front()
 * var param_4 = obj.Rear()
 * var param_5 = obj.isEmpty()
 * var param_6 = obj.isFull()
 */
