class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     * 
     * 4.9.2.5 4.1.3.1
     */
    carFleet(target, position, speed) {
        const map = new Map()
        const stack = []
        for(let tar = 0; tar< position.length; tar++) {
            map.set(position[tar], speed[tar])
        }
        position.sort((a,b) => b - a)
        for(let pos of position) {
            const left = (target - pos) / map.get(pos)
            if(stack.length === 0 || left > stack[stack.length -1]) {
            stack.push(left)

            }
        }
        return stack.length
    }
}
