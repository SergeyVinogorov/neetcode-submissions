class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {
const stack = []
let maxArea = 0

for (let i = 0; i < heights.length; i++) {
  const height = heights[i]
  let start = i

  while (
    stack.length &&
    stack[stack.length - 1][1] > height
  ) {
    const [index, prevHeight] = stack.pop()

    const width = i - index
    const area = prevHeight * width

    maxArea = Math.max(maxArea, area)

    start = index
  }

  stack.push([start, height])
}

while (stack.length) {
  const [index, height] = stack.pop()

  const width = heights.length - index
  const area = height * width

  maxArea = Math.max(maxArea, area)
}
        return maxArea
    }
}
