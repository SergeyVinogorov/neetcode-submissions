class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        /**
         * itterate through arr
         * launch binar search on each 
         */
        if(matrix.length === 1) {
            return matrix[0].includes(target)
        }
        let mid = Math.floor(matrix.length / 2)
        let left = 0
        let right = matrix.length -1
        while (left <= right) {
            const item = matrix[mid]
            const last = item[item.length - 1]
            if(last == target || item.includes(target)) {
                return true
            }
            if(last > target && !item.includes(target)) {
                right = mid -1
            }
            if(last < target) {
                left = mid + 1
            }
            mid = Math.floor((left + right) / 2)
        }
        return false
    }
}
