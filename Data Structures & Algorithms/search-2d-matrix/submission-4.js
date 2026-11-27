class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
  searchMatrix(matrix, target) {
    let top = 0
    let bottom = matrix.length - 1

    // 1. Ищем подходящую строку
    while (top <= bottom) {
      const row = Math.floor((top + bottom) / 2)

      const first = matrix[row][0]
      const last = matrix[row][matrix[row].length - 1]

      if (target < first) {
        bottom = row - 1
      } else if (target > last) {
        top = row + 1
      } else {
        // target может находиться только в этой строке

        let left = 0
        let right = matrix[row].length - 1

        // 2. Binary search внутри строки
        while (left <= right) {
          const mid = Math.floor((left + right) / 2)

          if (matrix[row][mid] === target) {
            return true
          }

          if (matrix[row][mid] < target) {
            left = mid + 1
          } else {
            right = mid - 1
          }
        }

        return false
      }
    }

    return false
  }
}
