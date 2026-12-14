class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let left = 0
        let right = nums.length - 1 
        while (left <= right) {
            const mid =  Math.floor((left + right) / 2)
            const value = nums[mid]
            if (value === target) {
                return mid
            }
            if(nums[left] <= value) {
                if(nums[left] <= target && target < value) {
                    right = mid - 1
                } else {
                    left = mid + 1
                }
            } else {
                {
        if (
          nums[mid] < target &&
          target <= nums[right]
        ) {
          left = mid + 1
        } else {
          right = mid - 1
        }
      }
            }
        }
        return -1
    }
}
