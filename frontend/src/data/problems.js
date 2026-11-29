export const PROBLEMS = {
  "two-sum": {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    category: "Array • Hash Table",
    description: {
      text: "Given an array of integers nums and an integer target, return indices of the two numbers in the array such that they add up to target.",
      notes: [
        "You may assume that each input would have exactly one solution, and you may not use the same element twice.",
        "You can return the answer in any order.",
      ],
    },
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
      },
      {
        input: "nums = [3,3], target = 6",
        output: "[0,1]",
      },
    ],
    constraints: [
      "2 ≤ nums.length ≤ 10⁴",
      "-10⁹ ≤ nums[i] ≤ 10⁹",
      "-10⁹ ≤ target ≤ 10⁹",
      "Only one valid answer exists",
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
  // Write your solution here
  
}

// Test cases
console.log(twoSum([2, 7, 11, 15], 9)); // Expected: [0, 1]
console.log(twoSum([3, 2, 4], 6)); // Expected: [1, 2]
console.log(twoSum([3, 3], 6)); // Expected: [0, 1]`,
      python: `def twoSum(nums, target):
    # Write your solution here
    pass

# Test cases
print(twoSum([2, 7, 11, 15], 9))  # Expected: [0, 1]
print(twoSum([3, 2, 4], 6))  # Expected: [1, 2]
print(twoSum([3, 3], 6))  # Expected: [0, 1]`,
      java: `import java.util.*;

class Solution {
    public static int[] twoSum(int[] nums, int target) {
        // Write your solution here
        
        return new int[0];
    }
    
    public static void main(String[] args) {
        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9))); // Expected: [0, 1]
        System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6))); // Expected: [1, 2]
        System.out.println(Arrays.toString(twoSum(new int[]{3, 3}, 6))); // Expected: [0, 1]
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    // Write your solution here
    
    return {};
}

int main() {
    vector<int> nums1 = {2,7,11,15};
    vector<int> res1 = twoSum(nums1, 9);
    cout << "[" << res1[0] << "," << res1[1] << "]" << endl; // Expected: [0,1]

    vector<int> nums2 = {3,2,4};
    vector<int> res2 = twoSum(nums2, 6);
    cout << "[" << res2[0] << "," << res2[1] << "]" << endl; // Expected: [1,2]

    vector<int> nums3 = {3,3};
    vector<int> res3 = twoSum(nums3, 6);
    cout << "[" << res3[0] << "," << res3[1] << "]" << endl; // Expected: [0,1]
}
`,
    },
    expectedOutput: {
      javascript: "[0,1]\n[1,2]\n[0,1]",
      python: "[0, 1]\n[1, 2]\n[0, 1]",
      java: "[0, 1]\n[1, 2]\n[0, 1]",
      cpp: "[0,1]\n[1,2]\n[0,1]"
    },
  },
    
  "second-largest-element": {
    id: "second-largest-element",
    title: "Find the Second Largest Element",
    difficulty: "Easy",
    category: "Array",
    description: {
      text: "Given an array of integers nums, return the second largest distinct element in the array. If the second largest element does not exist, return -1.",
      notes: [
        "All elements in the array may be identical, in which case there is no second largest distinct element.",
        "Try to solve it in a single pass with O(n) time complexity and O(1) extra space.",
      ],
    },
    examples: [
      {
        input: "nums = [12, 35, 1, 10, 34, 1]",
        output: "34",
        explanation: "The largest element is 35 and the second largest distinct element is 34.",
      },
      {
        input: "nums = [10, 5, 10]",
        output: "5",
        explanation: "The largest element is 10 and the second largest distinct element is 5.",
      },
      {
        input: "nums = [10, 10, 10]",
        output: "-1",
        explanation: "There is no second largest distinct element, so we return -1.",
      },
    ],
    constraints: [
      "2 ≤ nums.length ≤ 10⁵",
      "-10⁹ ≤ nums[i] ≤ 10⁹",
    ],
    starterCode: {
      javascript: `function secondLargest(nums) {
  // Write your solution here
  
}

// Test cases
console.log(secondLargest([12, 35, 1, 10, 34, 1])); // Expected: 34
console.log(secondLargest([10, 5, 10])); // Expected: 5
console.log(secondLargest([10, 10, 10])); // Expected: -1`,
      python: `def secondLargest(nums):
    # Write your solution here
    pass

# Test cases
print(secondLargest([12, 35, 1, 10, 34, 1]))  # Expected: 34
print(secondLargest([10, 5, 10]))  # Expected: 5
print(secondLargest([10, 10, 10]))  # Expected: -1`,
      java: `class Solution {
    public static int secondLargest(int[] nums) {
        // Write your solution here
        
        return -1;
    }
    
    public static void main(String[] args) {
        System.out.println(secondLargest(new int[]{12, 35, 1, 10, 34, 1})); // Expected: 34
        System.out.println(secondLargest(new int[]{10, 5, 10})); // Expected: 5
        System.out.println(secondLargest(new int[]{10, 10, 10})); // Expected: -1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int secondLargest(vector<int>& nums) {
    // Write your solution here
    
    return -1;
}

int main() {
    vector<int> nums1 = {12, 35, 1, 10, 34, 1};
    cout << secondLargest(nums1) << endl; // Expected: 34

    vector<int> nums2 = {10, 5, 10};
    cout << secondLargest(nums2) << endl; // Expected: 5

    vector<int> nums3 = {10, 10, 10};
    cout << secondLargest(nums3) << endl; // Expected: -1
}
`,
    },
    expectedOutput: {
      javascript: "34\n5\n-1",
      python: "34\n5\n-1",
      java: "34\n5\n-1",
      cpp: "34\n5\n-1",
    },
  },

  "reverse-array": {
    id: "reverse-array",
    title: "Reverse an Array",
    difficulty: "Easy",
    category: "Array • Two Pointers",
    description: {
      text: "Given an array of integers nums, reverse the elements of the array in-place.",
      notes: [
        "You must do this by modifying the input array in-place with O(1) extra memory.",
      ],
    },
    examples: [
      {
        input: "nums = [1, 2, 3, 4, 5]",
        output: "[5, 4, 3, 2, 1]",
        explanation: "Reversing [1, 2, 3, 4, 5] results in [5, 4, 3, 2, 1].",
      },
      {
        input: "nums = [10, 20, 30, 40]",
        output: "[40, 30, 20, 10]",
      },
      {
        input: "nums = [7]",
        output: "[7]",
      },
    ],
    constraints: [
      "1 ≤ nums.length ≤ 10⁵",
      "-10⁹ ≤ nums[i] ≤ 10⁹",
    ],
    starterCode: {
      javascript: `function reverseArray(nums) {
  // Write your solution here
  
}

// Test cases
let test1 = [1, 2, 3, 4, 5];
reverseArray(test1);
console.log(test1); // Expected: [5, 4, 3, 2, 1]

let test2 = [10, 20, 30, 40];
reverseArray(test2);
console.log(test2); // Expected: [40, 30, 20, 10]

let test3 = [7];
reverseArray(test3);
console.log(test3); // Expected: [7]`,
      python: `def reverseArray(nums):
    # Write your solution here
    pass

# Test cases
test1 = [1, 2, 3, 4, 5]
reverseArray(test1)
print(test1)  # Expected: [5, 4, 3, 2, 1]

test2 = [10, 20, 30, 40]
reverseArray(test2)
print(test2)  # Expected: [40, 30, 20, 10]

test3 = [7]
reverseArray(test3)
print(test3)  # Expected: [7]`,
      java: `import java.util.*;

class Solution {
    public static void reverseArray(int[] nums) {
        // Write your solution here
        
    }
    
    public static void main(String[] args) {
        int[] test1 = {1, 2, 3, 4, 5};
        reverseArray(test1);
        System.out.println(Arrays.toString(test1)); // Expected: [5, 4, 3, 2, 1]

        int[] test2 = {10, 20, 30, 40};
        reverseArray(test2);
        System.out.println(Arrays.toString(test2)); // Expected: [40, 30, 20, 10]

        int[] test3 = {7};
        reverseArray(test3);
        System.out.println(Arrays.toString(test3)); // Expected: [7]
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

void reverseArray(vector<int>& nums) {
    // Write your solution here
}

int main() {
    vector<int> test1 = {1, 2, 3, 4, 5};
    reverseArray(test1);
    for (int x : test1) cout << x << " ";
    cout << endl; // Expected: 5 4 3 2 1

    vector<int> test2 = {10, 20, 30, 40};
    reverseArray(test2);
    for (int x : test2) cout << x << " ";
    cout << endl; // Expected: 40 30 20 10

    vector<int> test3 = {7};
    reverseArray(test3);
    for (int x : test3) cout << x << " ";
    cout << endl; // Expected: 7
}
`,
    },
    expectedOutput: {
      javascript: "[5,4,3,2,1]\n[40,30,20,10]\n[7]",
      python: "[5, 4, 3, 2, 1]\n[40, 30, 20, 10]\n[7]",
      java: "[5, 4, 3, 2, 1]\n[40, 30, 20, 10]\n[7]",
      cpp: "5 4 3 2 1\n40 30 20 10\n7",
    },
  },

  "first-occurrence": {
    id: "first-occurrence",
    title: "Find the First Occurrence of an Element",
    difficulty: "Easy",
    category: "Array • Searching",
    description: {
      text: "Given an array of integers nums and an integer target, return the 0-based index of the first occurrence of target in nums. If target is not found in the array, return -1.",
      notes: [
        "If the target appears multiple times, return the smallest index where it occurs.",
      ],
    },
    examples: [
      {
        input: "nums = [4, 2, 7, 2, 9], target = 2",
        output: "1",
        explanation: "The number 2 first appears at index 1.",
      },
      {
        input: "nums = [10, 20, 30, 40], target = 30",
        output: "2",
      },
      {
        input: "nums = [1, 3, 5, 7], target = 4",
        output: "-1",
        explanation: "4 is not present in the array, so we return -1.",
      },
    ],
    constraints: [
      "1 ≤ nums.length ≤ 10⁵",
      "-10⁹ ≤ nums[i] ≤ 10⁹",
      "-10⁹ ≤ target ≤ 10⁹",
    ],
    starterCode: {
      javascript: `function firstOccurrence(nums, target) {
  // Write your solution here
  
}

// Test cases
console.log(firstOccurrence([4, 2, 7, 2, 9], 2)); // Expected: 1
console.log(firstOccurrence([10, 20, 30, 40], 30)); // Expected: 2
console.log(firstOccurrence([1, 3, 5, 7], 4)); // Expected: -1`,
      python: `def firstOccurrence(nums, target):
    # Write your solution here
    pass

# Test cases
print(firstOccurrence([4, 2, 7, 2, 9], 2))  # Expected: 1
print(firstOccurrence([10, 20, 30, 40], 30))  # Expected: 2
print(firstOccurrence([1, 3, 5, 7], 4))  # Expected: -1`,
      java: `class Solution {
    public static int firstOccurrence(int[] nums, int target) {
        // Write your solution here
        
        return -1;
    }
    
    public static void main(String[] args) {
        System.out.println(firstOccurrence(new int[]{4, 2, 7, 2, 9}, 2)); // Expected: 1
        System.out.println(firstOccurrence(new int[]{10, 20, 30, 40}, 30)); // Expected: 2
        System.out.println(firstOccurrence(new int[]{1, 3, 5, 7}, 4)); // Expected: -1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int firstOccurrence(vector<int>& nums, int target) {
    // Write your solution here
    
    return -1;
}

int main() {
    vector<int> nums1 = {4, 2, 7, 2, 9};
    cout << firstOccurrence(nums1, 2) << endl; // Expected: 1

    vector<int> nums2 = {10, 20, 30, 40};
    cout << firstOccurrence(nums2, 30) << endl; // Expected: 2

    vector<int> nums3 = {1, 3, 5, 7};
    cout << firstOccurrence(nums3, 4) << endl; // Expected: -1
}
`,
    },
    expectedOutput: {
      javascript: "1\n2\n-1",
      python: "1\n2\n-1",
      java: "1\n2\n-1",
      cpp: "1\n2\n-1",
    },
  },

  "missing-number": {
    id: "missing-number",
    title: "Find the Missing Number from 1 to N",
    difficulty: "Easy",
    category: "Array • Math • Bit Manipulation",
    description: {
      text: "Given an array nums containing n - 1 distinct integers in the range [1, n], return the only number in the range that is missing from the array.",
      notes: [
        "Try to implement a solution using only O(1) extra space and O(n) runtime complexity.",
      ],
    },
    examples: [
      {
        input: "nums = [1, 2, 4, 5]",
        output: "3",
        explanation: "n = 5 since there are 4 numbers, so all numbers are in the range [1, 5]. 3 is the missing number.",
      },
      {
        input: "nums = [2, 3, 1, 5]",
        output: "4",
        explanation: "n = 5, and 4 is missing from the array.",
      },
      {
        input: "nums = [1]",
        output: "2",
        explanation: "n = 2 since there is 1 number, so the range is [1, 2]. 2 is the missing number.",
      },
    ],
    constraints: [
      "1 ≤ nums.length ≤ 10⁵",
      "1 ≤ nums[i] ≤ nums.length + 1",
      "All the numbers of nums are unique",
    ],
    starterCode: {
      javascript: `function missingNumber(nums) {
  // Write your solution here
  
}

// Test cases
console.log(missingNumber([1, 2, 4, 5])); // Expected: 3
console.log(missingNumber([2, 3, 1, 5])); // Expected: 4
console.log(missingNumber([1])); // Expected: 2`,
      python: `def missingNumber(nums):
    # Write your solution here
    pass

# Test cases
print(missingNumber([1, 2, 4, 5]))  # Expected: 3
print(missingNumber([2, 3, 1, 5]))  # Expected: 4
print(missingNumber([1]))  # Expected: 2`,
      java: `class Solution {
    public static int missingNumber(int[] nums) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(missingNumber(new int[]{1, 2, 4, 5})); // Expected: 3
        System.out.println(missingNumber(new int[]{2, 3, 1, 5})); // Expected: 4
        System.out.println(missingNumber(new int[]{1})); // Expected: 2
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int missingNumber(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> nums1 = {1, 2, 4, 5};
    cout << missingNumber(nums1) << endl; // Expected: 3

    vector<int> nums2 = {2, 3, 1, 5};
    cout << missingNumber(nums2) << endl; // Expected: 4

    vector<int> nums3 = {1};
    cout << missingNumber(nums3) << endl; // Expected: 2
}
`,
    },
    expectedOutput: {
      javascript: "3\n4\n2",
      python: "3\n4\n2",
      java: "3\n4\n2",
      cpp: "3\n4\n2",
    },
  },

  "unique-element": {
    id: "unique-element",
    title: "Find the Unique Element",
    difficulty: "Easy",
    category: "Array • Bit Manipulation",
    description: {
      text: "Given a non-empty array of integers nums, every element appears twice except for one. Find that single unique element.",
      notes: [
        "You must implement a solution with a linear runtime complexity O(n) and use only constant extra space O(1).",
      ],
    },
    examples: [
      {
        input: "nums = [2, 2, 1]",
        output: "1",
      },
      {
        input: "nums = [4, 1, 2, 1, 2]",
        output: "4",
      },
      {
        input: "nums = [1]",
        output: "1",
      },
    ],
    constraints: [
      "1 ≤ nums.length ≤ 3 * 10⁴",
      "-3 * 10⁴ ≤ nums[i] ≤ 3 * 10⁴",
      "Each element in the array appears twice except for one element which appears only once",
    ],
    starterCode: {
      javascript: `function findUnique(nums) {
  // Write your solution here
  
}

// Test cases
console.log(findUnique([2, 2, 1])); // Expected: 1
console.log(findUnique([4, 1, 2, 1, 2])); // Expected: 4
console.log(findUnique([1])); // Expected: 1`,
      python: `def findUnique(nums):
    # Write your solution here
    pass

# Test cases
print(findUnique([2, 2, 1]))  # Expected: 1
print(findUnique([4, 1, 2, 1, 2]))  # Expected: 4
print(findUnique([1]))  # Expected: 1`,
      java: `class Solution {
    public static int findUnique(int[] nums) {
        // Write your solution here
        
        return 0;
    }
    
    public static void main(String[] args) {
        System.out.println(findUnique(new int[]{2, 2, 1})); // Expected: 1
        System.out.println(findUnique(new int[]{4, 1, 2, 1, 2})); // Expected: 4
        System.out.println(findUnique(new int[]{1})); // Expected: 1
    }
}`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int findUnique(vector<int>& nums) {
    // Write your solution here
    
    return 0;
}

int main() {
    vector<int> nums1 = {2, 2, 1};
    cout << findUnique(nums1) << endl; // Expected: 1

    vector<int> nums2 = {4, 1, 2, 1, 2};
    cout << findUnique(nums2) << endl; // Expected: 4

    vector<int> nums3 = {1};
    cout << findUnique(nums3) << endl; // Expected: 1
}
`,
    },
    expectedOutput: {
      javascript: "1\n4\n1",
      python: "1\n4\n1",
      java: "1\n4\n1",
      cpp: "1\n4\n1",
    },
  },
};

export const LANGUAGE_CONFIG = {
  javascript: {
    name: "JavaScript",
    icon: "/javascript.png",
    monacoLang: "javascript",
  },
  python: {
    name: "Python",
    icon: "/python.png",
    monacoLang: "python",
  },
  java: {
    name: "Java",
    icon: "/java.png",
    monacoLang: "java",
  },
  cpp: {
    name: "C++",
    icon: "/cpp.png",
    monacoLang: "cpp",
  },
};
