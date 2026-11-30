class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const group = new Map()
        for (let str of strs) {
            const normalized = str.split('').sort().join('')
            if(!group.has(normalized)) {
                group.set(normalized, [])
            }
            group.get(normalized).push(str)
        }
        return Array.from(group.values())
    }
}
