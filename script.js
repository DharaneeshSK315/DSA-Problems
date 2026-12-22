const days = [
  ["Data Types & Conditionals"],
  ["Data Types & Conditionals", "Loops & Number Logic"],
  ["Loops & Number Logic"],
  ["Loops & Number Logic", "Array Fundamentals"],
  ["Array Fundamentals"],
  ["Array Fundamentals"],
  ["Array Fundamentals", "Array Pairs & Frequency"],
  ["Array Pairs & Frequency", "Sorted Arrays"],
  ["Sorted Arrays", "Merging Arrays", "Advanced Arrays & Subarrays"],
  ["Advanced Arrays & Subarrays"],
  ["Advanced Arrays & Subarrays", "Strings Basics"],
  ["Strings Basics"],
  ["Strings Basics"],
  ["Strings Basics", "String Manipulation"],
  ["String Manipulation"],
  ["String Manipulation", "OOP & Class Design", "Hashing & Collections"],
  ["Hashing & Collections"],
  ["Hashing & Collections", "Bit Manipulation"],
  ["Bit Manipulation", "Recursion & Backtracking"],
  ["Recursion & Backtracking", "Dynamic Programming"],
  ["Dynamic Programming", "Binary Search"],
  ["Binary Search", "Sorting & Sliding Window", "Matrix"],
  ["Matrix", "Linked List"],
  ["Linked List"],
  ["Linked List", "Stack"],
  ["Stack", "Queue", "Trees"],
  ["Trees"],
  ["Trees"],
  ["Trees", "Greedy Algorithms"],
  ["Greedy Algorithms", "Graphs"]
];

const topicIcons = {
  "Data Types & Conditionals": "↕",
  "Loops & Number Logic": "≋",
  "Array Fundamentals": "[]",
  "Array Pairs & Frequency": "⇄",
  "Sorted Arrays": "↕",
  "Merging Arrays": "⌘",
  "Advanced Arrays & Subarrays": "A",
  "Strings Basics": "S",
  "String Manipulation": "✦",
  "OOP & Class Design": "O",
  "Hashing & Collections": "#",
  "Bit Manipulation": "01",
  "Recursion & Backtracking": "↩",
  "Dynamic Programming": "DP",
  "Binary Search": "⌕",
  "Sorting & Sliding Window": "≡",
  "Matrix": "▦",
  "Linked List": "→",
  "Stack": "▤",
  "Queue": "▥",
  "Trees": "Y",
  "Greedy Algorithms": "G",
  "Graphs": "⌁"
};

const grid = document.querySelector("#days-grid");
const practiceSection = document.querySelector("#practice");
const detailSection = document.querySelector("#day-detail");
const problemList = document.querySelector("#problem-list");
const searchInput = document.querySelector("#problem-search-input");
const noResults = document.querySelector("#no-results");
const detailDay = document.querySelector("#detail-day");
const detailTopicIcon = document.querySelector("#detail-topic-icon");
const detailTitle = document.querySelector("#detail-title");
const detailCount = document.querySelector("#detail-count");
const previousDayLink = document.querySelector("#previous-day-link");
const nextDayLink = document.querySelector("#next-day-link");

const dayOneProblems = [
  ["2235", "Add Two Integers", "add-two-integers"],
  ["2413", "Smallest Even Multiple", "smallest-even-multiple"],
  ["1523", "Count Odd Numbers in an Interval Range", "count-odd-numbers-in-an-interval-range"],
  ["1025", "Divisor Game", "divisor-game"],
  ["3516", "Find Closest Person", "find-closest-person"],
  ["2651", "Calculate Delayed Arrival Time", "calculate-delayed-arrival-time"],
  ["2806", "Account Balance After Rounded Purchase", "account-balance-after-rounded-purchase"],
  ["2481", "Minimum Cuts to Divide a Circle", "minimum-cuts-to-divide-a-circle"],
  ["3024", "Type of Triangle", "type-of-triangle"],
  ["836", "Rectangle Overlap", "rectangle-overlap"],
  ["2469", "Convert the Temperature", "convert-the-temperature"],
  ["2525", "Categorize Box According to Criteria", "categorize-box-according-to-criteria"],
  ["2769", "Find the Maximum Achievable Number", "find-the-maximum-achievable-number"],
  ["2119", "A Number After a Double Reversal", "a-number-after-a-double-reversal"],
  ["3099", "Harshad Number", "harshad-number"],
  ["2582", "Pass the Pillow", "pass-the-pillow"],
  ["1812", "Determine Color of a Chessboard Square", "determine-color-of-a-chessboard-square"]
];

const dayProblems = {
  1: dayOneProblems,
  2: [
    ["3274", "Check if Two Chessboard Squares Have the Same Color", "check-if-two-chessboard-squares-have-the-same-color"],
    ["2729", "Check if The Number is Fascinating", "check-if-the-number-is-fascinating"],
    ["292", "Nim Game", "nim-game"],
    ["3222", "Find the Winning Player in Coin Game", "find-the-winning-player-in-coin-game"],
    ["3360", "Stone Removal Game", "stone-removal-game"],
    ["593", "Valid Square", "valid-square"],
    ["412", "Fizz Buzz", "fizz-buzz"],
    ["118", "Pascal's Triangle", "pascals-triangle"],
    ["119", "Pascal's Triangle II", "pascals-triangle-ii"],
    ["441", "Arranging Coins", "arranging-coins"],
    ["2894", "Divisible and Non-divisible Sums Difference", "divisible-and-non-divisible-sums-difference"],
    ["1342", "Number of Steps to Reduce a Number to Zero", "number-of-steps-to-reduce-a-number-to-zero"],
    ["1281", "Subtract the Product and Sum of Digits of an Integer", "subtract-the-product-and-sum-of-digits-of-an-integer"],
    ["258", "Add Digits", "add-digits"],
    ["263", "Ugly Number", "ugly-number"],
    ["326", "Power of Three", "power-of-three"],
    ["342", "Power of Four", "power-of-four"]
  ],
  3: [
    ["2520", "Count the Digits That Divide a Number", "count-the-digits-that-divide-a-number"],
    ["2652", "Sum Multiples", "sum-multiples"],
    ["1688", "Count of Matches in Tournament", "count-of-matches-in-tournament"],
    ["2169", "Count Operations to Obtain Zero", "count-operations-to-obtain-zero"],
    ["1952", "Three Divisors", "three-divisors"],
    ["507", "Perfect Number", "perfect-number"],
    ["2180", "Count Integers With Even Digit Sum", "count-integers-with-even-digit-sum"],
    ["2544", "Alternating Digit Sum", "alternating-digit-sum"],
    ["2427", "Number of Common Factors", "number-of-common-factors"],
    ["1837", "Sum of Digits in Base K", "sum-of-digits-in-base-k"],
    ["367", "Valid Perfect Square", "valid-perfect-square"],
    ["231", "Power of Two", "power-of-two"],
    ["69", "Sqrt(x)", "sqrtx"],
    ["9", "Palindrome Number", "palindrome-number"],
    ["202", "Happy Number", "happy-number"],
    ["1518", "Water Bottles", "water-bottles"],
    ["1716", "Calculate Money in Leetcode Bank", "calculate-money-in-leetcode-bank"]
  ],
  4: [
    ["2843", "Count Symmetric Integers", "count-symmetric-integers"],
    ["1979", "Find Greatest Common Divisor of Array", "find-greatest-common-divisor-of-array"],
    ["762", "Prime No. of Set Bits in Binary Representation", "prime-number-of-set-bits-in-binary-representation"],
    ["2269", "Find the K-Beauty of a Number", "find-the-k-beauty-of-a-number"],
    ["2485", "Find the Pivot Integer", "find-the-pivot-integer"],
    ["1925", "Count Square Sum Triples", "count-square-sum-triples"],
    ["1317", "Convert Integer to the Sum of Two No-Zero Integers", "convert-integer-to-the-sum-of-two-no-zero-integers"],
    ["728", "Self Dividing Numbers", "self-dividing-numbers"],
    ["1103", "Distribute Candies to People", "distribute-candies-to-people"],
    ["2748", "Number of Beautiful Pairs", "number-of-beautiful-pairs"],
    ["66", "Plus One", "plus-one"],
    ["1492", "The kth Factor of n", "the-kth-factor-of-n"],
    ["204", "Count Primes", "count-primes"],
    ["1480", "Running Sum of 1d Array", "running-sum-of-1d-array"],
    ["1920", "Build Array from Permutation", "build-array-from-permutation"],
    ["2574", "Left and Right Sum Differences", "left-and-right-sum-differences"],
    ["1672", "Richest Customer Wealth", "richest-customer-wealth"]
  ],
  5: [
    ["1431", "Kids With the Greatest Number of Candies", "kids-with-the-greatest-number-of-candies"],
    ["2011", "Final Value of Variable After Performing Operations", "final-value-of-variable-after-performing-operations"],
    ["2798", "Number of Employees Who Met the Target", "number-of-employees-who-met-the-target"],
    ["1991", "Find the Middle Index in Array", "find-the-middle-index-in-array"],
    ["1748", "Sum of Unique Elements", "sum-of-unique-elements"],
    ["2942", "Find Words Containing Character", "find-words-containing-character"],
    ["3065", "Minimum Operations to Exceed Threshold Value I", "minimum-operations-to-exceed-threshold-value-i"],
    ["1550", "Three Consecutive Odds", "three-consecutive-odds"],
    ["2089", "Find Target Indices After Sorting Array", "find-target-indices-after-sorting-array"],
    ["2535", "Difference Between Element Sum and Digit Sum of an Array", "difference-between-element-sum-and-digit-sum-of-an-array"],
    ["1534", "Count Good Triplets", "count-good-triplets"],
    ["747", "Largest Number At Least Twice of Others", "largest-number-at-least-twice-of-others"],
    ["1827", "Min Operations to Make the Array Increasing", "minimum-operations-to-make-the-array-increasing"],
    ["1295", "Find Numbers with Even Number of Digits", "find-numbers-with-even-number-of-digits"],
    ["1732", "Find the Highest Altitude", "find-the-highest-altitude"],
    ["414", "Third Maximum Number", "third-maximum-number"],
    ["1929", "Concatenation of Array", "concatenation-of-array"]
  ],
  6: [
    ["1365", "How Many Numbers Are Smaller Than the Current Number", "how-many-numbers-are-smaller-than-the-current-number"],
    ["724", "Find Pivot Index", "find-pivot-index"],
    ["1464", "Maximum Product of Two Elements in an Array", "maximum-product-of-two-elements-in-an-array"],
    ["1913", "Maximum Product Difference Between Two Pairs", "maximum-product-difference-between-two-pairs"],
    ["2733", "Neither Minimum nor Maximum", "neither-minimum-nor-maximum"],
    ["628", "Maximum Product of Three Numbers", "maximum-product-of-three-numbers"],
    ["2016", "Maximum Difference Between Increasing Elements", "maximum-difference-between-increasing-elements"],
    ["1491", "Average Salary Excluding the Min and Max Salary", "average-salary-excluding-the-minimum-and-maximum-salary"],
    ["2656", "Maximum Sum With Exactly K Elements", "maximum-sum-with-exactly-k-elements"],
    ["2873", "Maximum Value of an Ordered Triplet I", "maximum-value-of-an-ordered-triplet-i"],
    ["1822", "Sign of the Product of an Array", "sign-of-the-product-of-an-array"],
    ["2148", "Count Elements With Strictly Smaller and Greater Elements", "count-elements-with-strictly-smaller-and-greater-elements"],
    ["2210", "Count Hills and Valleys in an Array", "count-hills-and-valleys-in-an-array"],
    ["3151", "Special Array I", "special-array-i"],
    ["1769", "Min No. of Operations to Move All Balls to Each Box", "minimum-number-of-operations-to-move-all-balls-to-each-box"],
    ["2482", "Difference Between Ones and Zeros in Row and Column", "difference-between-ones-and-zeros-in-row-and-column"],
    ["238", "Product of Array Except Self", "product-of-array-except-self"]
  ],
  7: [
    ["1877", "Minimize Maximum Pair Sum in Array", "minimize-maximum-pair-sum-in-array"],
    ["1512", "Number of Good Pairs", "number-of-good-pairs"],
    ["1", "Two Sum", "two-sum"],
    ["350", "Intersection of Two Arrays II", "intersection-of-two-arrays-ii"],
    ["2006", "Count No. of Pairs With Absolute Difference K", "count-number-of-pairs-with-absolute-difference-k"],
    ["2824", "Count Pairs Whose Sum is Less than Target", "count-pairs-whose-sum-is-less-than-target"],
    ["2441", "Largest Positive Integer That Exists With Its Negative", "largest-positive-integer-that-exists-with-its-negative"],
    ["219", "Contains Duplicate II", "contains-duplicate-ii"],
    ["349", "Intersection of Two Arrays", "intersection-of-two-arrays"],
    ["1394", "Find Lucky Integer in an Array", "find-lucky-integer-in-an-array"],
    ["217", "Contains Duplicate", "contains-duplicate"],
    ["561", "Array Partition", "array-partition"],
    ["1207", "Unique Number of Occurrences", "unique-number-of-occurrences"],
    ["645", "Set Mismatch", "set-mismatch"],
    ["169", "Majority Element", "majority-element"],
    ["1346", "Check If N and Its Double Exist", "check-if-n-and-its-double-exist"],
    ["2367", "Number of Arithmetic Triplets", "number-of-arithmetic-triplets"]
  ],
  8: [
    ["2965", "Find Missing and Repeated Values", "find-missing-and-repeated-values"],
    ["3289", "The Two Sneaky Numbers of Digitville", "the-two-sneaky-numbers-of-digitville"],
    ["2465", "Number of Distinct Averages", "number-of-distinct-averages"],
    ["532", "K-diff Pairs in an Array", "k-diff-pairs-in-an-array"],
    ["442", "Find All Duplicates in an Array", "find-all-duplicates-in-an-array"],
    ["35", "Search Insert Position", "search-insert-position"],
    ["896", "Monotonic Array", "monotonic-array"],
    ["941", "Valid Mountain Array", "valid-mountain-array"],
    ["26", "Remove Duplicates from Sorted Array", "remove-duplicates-from-sorted-array"],
    ["27", "Remove Element", "remove-element"],
    ["1752", "Check if Array Is Sorted and Rotated", "check-if-array-is-sorted-and-rotated"],
    ["977", "Squares of a Sorted Array", "squares-of-a-sorted-array"],
    ["852", "Peak Index in a Mountain Array", "peak-index-in-a-mountain-array"],
    ["33", "Search in Rotated Sorted Array", "search-in-rotated-sorted-array"],
    ["81", "Search in Rotated Sorted Array II", "search-in-rotated-sorted-array-ii"],
    ["153", "Find Minimum in Rotated Sorted Array", "find-minimum-in-rotated-sorted-array"],
    ["167", "Two Sum II - Input Array Is Sorted", "two-sum-ii-input-array-is-sorted"]
  ],
  9: [
    ["80", "Remove Duplicates from Sorted Array II", "remove-duplicates-from-sorted-array-ii"],
    ["34", "First and Last Position of Element in Sorted Array", "find-first-and-last-position-of-element-in-sorted-array"],
    ["2540", "Minimum Common Value", "minimum-common-value"],
    ["1385", "Find the Distance Value Between Two Arrays", "find-the-distance-value-between-two-arrays"],
    ["88", "Merge Sorted Array", "merge-sorted-array"],
    ["2215", "Find the Difference of Two Arrays", "find-the-difference-of-two-arrays"],
    ["2570", "Merge Two 2D Arrays by Summing Values", "merge-two-2d-arrays-by-summing-values"],
    ["2956", "Find Common Elements Between Two Arrays", "find-common-elements-between-two-arrays"],
    ["1460", "Make Two Arrays Equal by Reversing Subarrays", "make-two-arrays-equal-by-reversing-subarrays"],
    ["643", "Maximum Average Subarray I", "maximum-average-subarray-i"],
    ["1588", "Sum of All Odd Length Subarrays", "sum-of-all-odd-length-subarrays"],
    ["1800", "Maximum Ascending Subarray Sum", "maximum-ascending-subarray-sum"],
    ["283", "Move Zeroes", "move-zeroes"],
    ["905", "Sort Array By Parity", "sort-array-by-parity"],
    ["1470", "Shuffle the Array", "shuffle-the-array"],
    ["922", "Sort Array By Parity II", "sort-array-by-parity-ii"],
    ["448", "Find All Numbers Disappeared in an Array", "find-all-numbers-disappeared-in-an-array"]
  ],
  10: [
    ["485", "Max Consecutive Ones", "max-consecutive-ones"],
    ["674", "Longest Continuous Increasing Subsequence", "longest-continuous-increasing-subsequence"],
    ["1089", "Duplicate Zeros", "duplicate-zeros"],
    ["2460", "Apply Operations to an Array", "apply-operations-to-an-array"],
    ["1051", "Height Checker", "height-checker"],
    ["1122", "Relative Sort Array", "relative-sort-array"],
    ["3105", "Longest Strictly Increasing or Strictly Decreasing Subarray", "longest-strictly-increasing-or-strictly-decreasing-subarray"],
    ["1869", "Longer Contiguous Segments of Ones than Zeros", "longer-contiguous-segments-of-ones-than-zeros"],
    ["2765", "Longest Alternating Subarray", "longest-alternating-subarray"],
    ["1287", "Element Appearing More Than 25% In Sorted Array", "element-appearing-more-than-25-in-sorted-array"],
    ["1413", "Minimum Value to Get Positive Step by Step Sum", "minimum-value-to-get-positive-step-by-step-sum"],
    ["1343", "No. of Sub-arrays of Size K and Average ≥ Threshold", "number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold"],
    ["53", "Maximum Subarray", "maximum-subarray"],
    ["560", "Subarray Sum Equals K", "subarray-sum-equals-k"],
    ["209", "Minimum Size Subarray Sum", "minimum-size-subarray-sum"],
    ["713", "Subarray Product Less Than K", "subarray-product-less-than-k"],
    ["974", "Subarray Sums Divisible by K", "subarray-sums-divisible-by-k"]
  ],
  11: [
    ["152", "Maximum Product Subarray", "maximum-product-subarray"],
    ["1004", "Max Consecutive Ones III", "max-consecutive-ones-iii"],
    ["2149", "Rearrange Array Elements by Sign", "rearrange-array-elements-by-sign"],
    ["2161", "Partition Array According to Given Pivot", "partition-array-according-to-given-pivot"],
    ["128", "Longest Consecutive Sequence", "longest-consecutive-sequence"],
    ["75", "Sort Colors", "sort-colors"],
    ["2348", "Number of Zero-Filled Subarrays", "number-of-zero-filled-subarrays"],
    ["1493", "Longest Subarray of 1's After Deleting One Element", "longest-subarray-of-1s-after-deleting-one-element"],
    ["1528", "Shuffle String", "shuffle-string"],
    ["2114", "Maximum Number of Words Found in Sentences", "maximum-number-of-words-found-in-sentences"],
    ["1773", "Count Items Matching a Rule", "count-items-matching-a-rule"],
    ["2828", "Check if a String Is an Acronym of Words", "check-if-a-string-is-an-acronym-of-words"],
    ["2000", "Reverse Prefix of Word", "reverse-prefix-of-word"],
    ["3110", "Score of a String", "score-of-a-string"],
    ["1704", "Determine if String Halves Are Alike", "determine-if-string-halves-are-alike"],
    ["2810", "Faulty Keyboard", "faulty-keyboard"],
    ["2678", "Number of Senior Citizens", "number-of-senior-citizens"]
  ],
  12: [
    ["2325", "Decode the Message", "decode-the-message"],
    ["1844", "Replace All Digits with Characters", "replace-all-digits-with-characters"],
    ["1880", "Check if Word Equals Summation of Two Words", "check-if-word-equals-summation-of-two-words"],
    ["2185", "Counting Words With a Given Prefix", "counting-words-with-a-given-prefix"],
    ["14", "Longest Common Prefix", "longest-common-prefix"],
    ["1309", "Decrypt String from Alphabet to Integer Mapping", "decrypt-string-from-alphabet-to-integer-mapping"],
    ["2490", "Circular Sentence", "circular-sentence"],
    ["3019", "Number of Changing Keys", "number-of-changing-keys"],
    ["434", "Number of Segments in a String", "number-of-segments-in-a-string"],
    ["344", "Reverse String", "reverse-string"],
    ["709", "To Lower Case", "to-lower-case"],
    ["557", "Reverse Words in a String III", "reverse-words-in-a-string-iii"],
    ["1768", "Merge Strings Alternately", "merge-strings-alternately"],
    ["1678", "Goal Parser Interpretation", "goal-parser-interpretation"],
    ["2129", "Capitalize the Title", "capitalize-the-title"],
    ["1108", "Defanging an IP Address", "defanging-an-ip-address"],
    ["28", "Index of the First Occurrence in a String", "find-the-index-of-the-first-occurrence-in-a-string"]
  ],
  13: [
    ["392", "Is Subsequence", "is-subsequence"],
    ["1832", "Check if the Sentence Is Pangram", "check-if-the-sentence-is-pangram"],
    ["1684", "Count the Number of Consistent Strings", "count-the-number-of-consistent-strings"],
    ["1662", "Check If Two String Arrays are Equivalent", "check-if-two-string-arrays-are-equivalent"],
    ["125", "Valid Palindrome", "valid-palindrome"],
    ["345", "Reverse Vowels of a String", "reverse-vowels-of-a-string"],
    ["541", "Reverse String II", "reverse-string-ii"],
    ["1903", "Largest Odd Number in String", "largest-odd-number-in-string"],
    ["2697", "Lexicographically Smallest Palindrome", "lexicographically-smallest-palindrome"],
    ["2108", "Find First Palindromic String in the Array", "find-first-palindromic-string-in-the-array"],
    ["1614", "Maximum Nesting Depth of the Parentheses", "maximum-nesting-depth-of-the-parentheses"],
    ["1021", "Remove Outermost Parentheses", "remove-outermost-parentheses"],
    ["1446", "Consecutive Characters", "consecutive-characters"],
    ["917", "Reverse Only Letters", "reverse-only-letters"],
    ["2264", "Largest 3-Same-Digit Number in String", "largest-3-same-digit-number-in-string"],
    ["1957", "Delete Characters to Make Fancy String", "delete-characters-to-make-fancy-string"],
    ["680", "Valid Palindrome II", "valid-palindrome-ii"]
  ],
  14: [
    ["796", "Rotate String", "rotate-string"],
    ["1790", "Check if One String Swap Can Make Strings Equal", "check-if-one-string-swap-can-make-strings-equal"],
    ["1758", "Min Changes To Make Alternating Binary String", "minimum-changes-to-make-alternating-binary-string"],
    ["520", "Detect Capital", "detect-capital"],
    ["1189", "Maximum Number of Balloons", "maximum-number-of-balloons"],
    ["2109", "Adding Spaces to a String", "adding-spaces-to-a-string"],
    ["443", "String Compression", "string-compression"],
    ["1910", "Remove All Occurrences of a Substring", "remove-all-occurrences-of-a-substring"],
    ["1668", "Maximum Repeating Substring", "maximum-repeating-substring"],
    ["459", "Repeated Substring Pattern", "repeated-substring-pattern"],
    ["409", "Longest Palindrome", "longest-palindrome"],
    ["387", "First Unique Character in a String", "first-unique-character-in-a-string"],
    ["383", "Ransom Note", "ransom-note"],
    ["771", "Jewels and Stones", "jewels-and-stones"],
    ["242", "Valid Anagram", "valid-anagram"],
    ["1816", "Truncate Sentence", "truncate-sentence"],
    ["58", "Length of Last Word", "length-of-last-word"]
  ],
  15: [
    ["1160", "Find Words That Can Be Formed by Characters", "find-words-that-can-be-formed-by-characters"],
    ["1859", "Sorting the Sentence", "sorting-the-sentence"],
    ["1967", "No. of Strings That Appear as Substrings in Word", "number-of-strings-that-appear-as-substrings-in-word"],
    ["819", "Most Common Word", "most-common-word"],
    ["290", "Word Pattern", "word-pattern"],
    ["1876", "Substrings of Size Three with Distinct Characters", "substrings-of-size-three-with-distinct-characters"],
    ["884", "Uncommon Words from Two Sentences", "uncommon-words-from-two-sentences"],
    ["2085", "Count Common Words With One Occurrence", "count-common-words-with-one-occurrence"],
    ["1455", "Check If a Word Occurs As a Prefix of Any Word in a Sentence", "check-if-a-word-occurs-as-a-prefix-of-any-word-in-a-sentence"],
    ["1408", "String Matching in an Array", "string-matching-in-an-array"],
    ["1935", "Maximum Number of Words You Can Type", "maximum-number-of-words-you-can-type"],
    ["1422", "Maximum Score After Splitting a String", "maximum-score-after-splitting-a-string"],
    ["415", "Add Strings", "add-strings"],
    ["696", "Count Binary Substrings", "count-binary-substrings"],
    ["168", "Excel Sheet Column Title", "excel-sheet-column-title"],
    ["151", "Reverse Words in a String", "reverse-words-in-a-string"],
    ["567", "Permutation in String", "permutation-in-string"]
  ],
  16: [
    ["438", "Find All Anagrams in a String", "find-all-anagrams-in-a-string"],
    ["424", "Longest Repeating Character Replacement", "longest-repeating-character-replacement"],
    ["1456", "Max No. of Vowels in a Substring of Given Length", "maximum-number-of-vowels-in-a-substring-of-given-length"],
    ["49", "Group Anagrams", "group-anagrams"],
    ["648", "Replace Words", "replace-words"],
    ["647", "Palindromic Substrings", "palindromic-substrings"],
    ["1603", "Design Parking System", "design-parking-system"],
    ["1656", "Design an Ordered Stream", "design-an-ordered-stream"],
    ["303", "Range Sum Query - Immutable", "range-sum-query-immutable"],
    ["2043", "Simple Bank System", "simple-bank-system"],
    ["1845", "Seat Reservation Manager", "seat-reservation-manager"],
    ["1476", "Subrectangle Queries", "subrectangle-queries"],
    ["1352", "Product of the Last K Numbers", "product-of-the-last-k-numbers"],
    ["705", "Design HashSet", "design-hashset"],
    ["1046", "Last Stone Weight", "last-stone-weight"],
    ["703", "Kth Largest Element in a Stream", "kth-largest-element-in-a-stream"],
    ["2558", "Take Gifts From the Richest Pile", "take-gifts-from-the-richest-pile"]
  ],
  17: [
    ["1337", "The K Weakest Rows in a Matrix", "the-k-weakest-rows-in-a-matrix"],
    ["506", "Relative Ranks", "relative-ranks"],
    ["2099", "Subsequence of Length K With the Largest Sum", "find-subsequence-of-length-k-with-the-largest-sum"],
    ["2154", "Keep Multiplying Found Values by Two", "keep-multiplying-found-values-by-two"],
    ["2351", "First Letter to Appear Twice", "first-letter-to-appear-twice"],
    ["1436", "Destination City", "destination-city"],
    ["2032", "Two Out of Three", "two-out-of-three"],
    ["13", "Roman to Integer", "roman-to-integer"],
    ["205", "Isomorphic Strings", "isomorphic-strings"],
    ["706", "Design HashMap", "design-hashmap"],
    ["3005", "Count Elements With Maximum Frequency", "count-elements-with-maximum-frequency"],
    ["1941", "Check if All Characters Have Equal No. of Occurrences", "check-if-all-characters-have-equal-number-of-occurrences"],
    ["2287", "Rearrange Characters to Make Target String", "rearrange-characters-to-make-target-string"],
    ["389", "Find the Difference", "find-the-difference"],
    ["2404", "Most Frequent Even Element", "most-frequent-even-element"],
    ["697", "Degree of an Array", "degree-of-an-array"],
    ["215", "Kth Largest Element in an Array", "kth-largest-element-in-an-array"]
  ],
  18: [
    ["973", "K Closest Points to Origin", "k-closest-points-to-origin"],
    ["347", "Top K Frequent Elements", "top-k-frequent-elements"],
    ["451", "Sort Characters By Frequency", "sort-characters-by-frequency"],
    ["136", "Single Number", "single-number"],
    ["191", "Number of 1 Bits", "number-of-1-bits"],
    ["338", "Counting Bits", "counting-bits"],
    ["268", "Missing Number", "missing-number"],
    ["190", "Reverse Bits", "reverse-bits"],
    ["461", "Hamming Distance", "hamming-distance"],
    ["2220", "Minimum Bit Flips to Convert Number", "minimum-bit-flips-to-convert-number"],
    ["1009", "Complement of Base 10 Integer", "complement-of-base-10-integer"],
    ["476", "Number Complement", "number-complement"],
    ["693", "Binary Number with Alternating Bits", "binary-number-with-alternating-bits"],
    ["1356", "Sort Integers by The Number of 1 Bits", "sort-integers-by-the-number-of-1-bits"],
    ["2595", "Number of Even and Odd Bits", "number-of-even-and-odd-bits"],
    ["67", "Add Binary", "add-binary"],
    ["1486", "XOR Operation in an Array", "xor-operation-in-an-array"]
  ],
  19: [
    ["1720", "Decode XORed Array", "decode-xored-array"],
    ["1863", "Sum of All Subset XOR Totals", "sum-of-all-subset-xor-totals"],
    ["405", "Convert a Number to Hexadecimal", "convert-a-number-to-hexadecimal"],
    ["868", "Binary Gap", "binary-gap"],
    ["137", "Single Number II", "single-number-ii"],
    ["260", "Single Number III", "single-number-iii"],
    ["78", "Subsets", "subsets"],
    ["1318", "Minimum Flips to Make a OR b Equal to c", "minimum-flips-to-make-a-or-b-equal-to-c"],
    ["2433", "Find The Original Array of Prefix Xor", "find-the-original-array-of-prefix-xor"],
    ["509", "Fibonacci Number", "fibonacci-number"],
    ["1137", "N-th Tribonacci Number", "n-th-tribonacci-number"],
    ["50", "Pow(x, n)", "powx-n"],
    ["416", "Partition Equal Subset Sum", "partition-equal-subset-sum"],
    ["1823", "Find the Winner of the Circular Game", "find-the-winner-of-the-circular-game"],
    ["22", "Generate Parentheses", "generate-parentheses"],
    ["46", "Permutations", "permutations"],
    ["77", "Combinations", "combinations"]
  ],
  20: [
    ["39", "Combination Sum", "combination-sum"],
    ["784", "Letter Case Permutation", "letter-case-permutation"],
    ["70", "Climbing Stairs", "climbing-stairs"],
    ["121", "Best Time to Buy and Sell Stock", "best-time-to-buy-and-sell-stock"],
    ["746", "Min Cost Climbing Stairs", "min-cost-climbing-stairs"],
    ["198", "House Robber", "house-robber"],
    ["322", "Coin Change", "coin-change"],
    ["1143", "Longest Common Subsequence", "longest-common-subsequence"],
    ["516", "Longest Palindromic Subsequence", "longest-palindromic-subsequence"],
    ["300", "Longest Increasing Subsequence", "longest-increasing-subsequence"],
    ["221", "Maximal Square", "maximal-square"],
    ["213", "House Robber II", "house-robber-ii"],
    ["740", "Delete and Earn", "delete-and-earn"],
    ["122", "Best Time to Buy and Sell Stock II", "best-time-to-buy-and-sell-stock-ii"],
    ["714", "Best Time to Buy and Sell Stock with Transaction Fee", "best-time-to-buy-and-sell-stock-with-transaction-fee"],
    ["62", "Unique Paths", "unique-paths"],
    ["64", "Minimum Path Sum", "minimum-path-sum"]
  ],
  21: [
    ["494", "Target Sum", "target-sum"],
    ["72", "Edit Distance", "edit-distance"],
    ["583", "Delete Operation for Two Strings", "delete-operation-for-two-strings"],
    ["518", "Coin Change II", "coin-change-ii"],
    ["1043", "Partition Array for Maximum Sum", "partition-array-for-maximum-sum"],
    ["63", "Unique Paths II", "unique-paths-ii"],
    ["120", "Triangle", "triangle"],
    ["931", "Minimum Falling Path Sum", "minimum-falling-path-sum"],
    ["1277", "Count Square Submatrices with All Ones", "count-square-submatrices-with-all-ones"],
    ["1641", "Count Sorted Vowel Strings", "count-sorted-vowel-strings"],
    ["704", "Binary Search", "binary-search"],
    ["374", "Guess Number Higher or Lower", "guess-number-higher-or-lower"],
    ["278", "First Bad Version", "first-bad-version"],
    ["744", "Find Smallest Letter Greater Than Target", "find-smallest-letter-greater-than-target"],
    ["1351", "Count Negative Numbers in a Sorted Matrix", "count-negative-numbers-in-a-sorted-matrix"],
    ["2529", "Max Count of Positive Integer and Negative Integer", "maximum-count-of-positive-integer-and-negative-integer"],
    ["1539", "Kth Missing Positive Number", "kth-missing-positive-number"]
  ],
  22: [
    ["875", "Koko Eating Bananas", "koko-eating-bananas"],
    ["162", "Find Peak Element", "find-peak-element"],
    ["1011", "Capacity To Ship Packages Within D Days", "capacity-to-ship-packages-within-d-days"],
    ["1283", "Find the Smallest Divisor Given a Threshold", "find-the-smallest-divisor-given-a-threshold"],
    ["2226", "Maximum Candies Allocated to K Children", "maximum-candies-allocated-to-k-children"],
    ["1299", "Replace Elements with Greatest Element on Right Side", "replace-elements-with-greatest-element-on-right-side"],
    ["2379", "Min Recolors to Get K Consecutive Black Blocks", "minimum-recolors-to-get-k-consecutive-black-blocks"],
    ["1984", "Min Difference Between Highest and Lowest of K Scores", "minimum-difference-between-highest-and-lowest-of-k-scores"],
    ["1200", "Minimum Absolute Difference", "minimum-absolute-difference"],
    ["189", "Rotate Array", "rotate-array"],
    ["3", "Longest Substring Without Repeating Characters", "longest-substring-without-repeating-characters"],
    ["912", "Sort an Array", "sort-an-array"],
    ["1749", "Maximum Absolute Sum of Any Subarray", "maximum-absolute-sum-of-any-subarray"],
    ["867", "Transpose Matrix", "transpose-matrix"],
    ["1380", "Lucky Numbers in a Matrix", "lucky-numbers-in-a-matrix"],
    ["1572", "Matrix Diagonal Sum", "matrix-diagonal-sum"],
    ["566", "Reshape the Matrix", "reshape-the-matrix"]
  ],
  23: [
    ["1886", "Determine Whether Matrix Can Be Obtained By Rotation", "determine-whether-matrix-can-be-obtained-by-rotation"],
    ["832", "Flipping an Image", "flipping-an-image"],
    ["2373", "Largest Local Values in a Matrix", "largest-local-values-in-a-matrix"],
    ["1252", "Cells with Odd Values in a Matrix", "cells-with-odd-values-in-a-matrix"],
    ["766", "Toeplitz Matrix", "toeplitz-matrix"],
    ["2133", "Check if Every Row and Column Contains All Numbers", "check-if-every-row-and-column-contains-all-numbers"],
    ["1582", "Special Positions in a Binary Matrix", "special-positions-in-a-binary-matrix"],
    ["1260", "Shift 2D Grid", "shift-2d-grid"],
    ["48", "Rotate Image", "rotate-image"],
    ["54", "Spiral Matrix", "spiral-matrix"],
    ["74", "Search a 2D Matrix", "search-a-2d-matrix"],
    ["378", "Kth Smallest Element in a Sorted Matrix", "kth-smallest-element-in-a-sorted-matrix"],
    ["885", "Spiral Matrix III", "spiral-matrix-iii"],
    ["498", "Diagonal Traverse", "diagonal-traverse"],
    ["59", "Spiral Matrix II", "spiral-matrix-ii"],
    ["73", "Set Matrix Zeroes", "set-matrix-zeroes"],
    ["206", "Reverse Linked List", "reverse-linked-list"]
  ],
  24: [
    ["876", "Middle of the Linked List", "middle-of-the-linked-list"],
    ["141", "Linked List Cycle", "linked-list-cycle"],
    ["83", "Remove Duplicates from Sorted List", "remove-duplicates-from-sorted-list"],
    ["203", "Remove Linked List Elements", "remove-linked-list-elements"],
    ["160", "Intersection of Two Linked Lists", "intersection-of-two-linked-lists"],
    ["234", "Palindrome Linked List", "palindrome-linked-list"],
    ["21", "Merge Two Sorted Lists", "merge-two-sorted-lists"],
    ["1290", "Convert Binary Number in a Linked List to Integer", "convert-binary-number-in-a-linked-list-to-integer"],
    ["146", "LRU Cache", "lru-cache"],
    ["707", "Design Linked List", "design-linked-list"],
    ["1472", "Design Browser History", "design-browser-history"],
    ["19", "Remove Nth Node From End of List", "remove-nth-node-from-end-of-list"],
    ["142", "Linked List Cycle II", "linked-list-cycle-ii"],
    ["328", "Odd Even Linked List", "odd-even-linked-list"],
    ["24", "Swap Nodes in Pairs", "swap-nodes-in-pairs"],
    ["2095", "Delete the Middle Node of a Linked List", "delete-the-middle-node-of-a-linked-list"],
    ["2130", "Maximum Twin Sum of a Linked List", "maximum-twin-sum-of-a-linked-list"]
  ],
  25: [
    ["237", "Delete Node in a Linked List", "delete-node-in-a-linked-list"],
    ["2807", "Insert Greatest Common Divisors in Linked List", "insert-greatest-common-divisors-in-linked-list"],
    ["2181", "Merge Nodes in Between Zeros", "merge-nodes-in-between-zeros"],
    ["20", "Valid Parentheses", "valid-parentheses"],
    ["496", "Next Greater Element I", "next-greater-element-i"],
    ["225", "Implement Stack using Queues", "implement-stack-using-queues"],
    ["1047", "Remove All Adjacent Duplicates In String", "remove-all-adjacent-duplicates-in-string"],
    ["844", "Backspace String Compare", "backspace-string-compare"],
    ["682", "Baseball Game", "baseball-game"],
    ["1475", "Final Prices With a Special Discount in a Shop", "final-prices-with-a-special-discount-in-a-shop"],
    ["1544", "Make The String Great", "make-the-string-great"],
    ["739", "Daily Temperatures", "daily-temperatures"],
    ["901", "Online Stock Span", "online-stock-span"],
    ["735", "Asteroid Collision", "asteroid-collision"],
    ["227", "Basic Calculator II", "basic-calculator-ii"],
    ["155", "Min Stack", "min-stack"],
    ["503", "Next Greater Element II", "next-greater-element-ii"]
  ],
  26: [
    ["150", "Evaluate Reverse Polish Notation", "evaluate-reverse-polish-notation"],
    ["2390", "Removing Stars From a String", "removing-stars-from-a-string"],
    ["921", "Minimum Add to Make Parentheses Valid", "minimum-add-to-make-parentheses-valid"],
    ["232", "Implement Queue using Stacks", "implement-queue-using-stacks"],
    ["933", "Number of Recent Calls", "number-of-recent-calls"],
    ["2073", "Time Needed to Buy Tickets", "time-needed-to-buy-tickets"],
    ["1700", "Number of Students Unable to Eat Lunch", "number-of-students-unable-to-eat-lunch"],
    ["622", "Design Circular Queue", "design-circular-queue"],
    ["641", "Design Circular Deque", "design-circular-deque"],
    ["950", "Reveal Cards In Increasing Order", "reveal-cards-in-increasing-order"],
    ["1670", "Design Front Middle Back Queue", "design-front-middle-back-queue"],
    ["144", "Binary Tree Preorder Traversal", "binary-tree-preorder-traversal"],
    ["94", "Binary Tree Inorder Traversal", "binary-tree-inorder-traversal"],
    ["145", "Binary Tree Postorder Traversal", "binary-tree-postorder-traversal"],
    ["104", "Maximum Depth of Binary Tree", "maximum-depth-of-binary-tree"],
    ["111", "Minimum Depth of Binary Tree", "minimum-depth-of-binary-tree"],
    ["559", "Maximum Depth of N-ary Tree", "maximum-depth-of-n-ary-tree"]
  ],
  27: [
    ["589", "N-ary Tree Preorder Traversal", "n-ary-tree-preorder-traversal"],
    ["590", "N-ary Tree Postorder Traversal", "n-ary-tree-postorder-traversal"],
    ["543", "Diameter of Binary Tree", "diameter-of-binary-tree"],
    ["110", "Balanced Binary Tree", "balanced-binary-tree"],
    ["112", "Path Sum", "path-sum"],
    ["404", "Sum of Left Leaves", "sum-of-left-leaves"],
    ["257", "Binary Tree Paths", "binary-tree-paths"],
    ["872", "Leaf-Similar Trees", "leaf-similar-trees"],
    ["965", "Univalued Binary Tree", "univalued-binary-tree"],
    ["2236", "Root Equals Sum of Children", "root-equals-sum-of-children"],
    ["671", "Second Minimum Node In a Binary Tree", "second-minimum-node-in-a-binary-tree"],
    ["1022", "Sum of Root To Leaf Binary Numbers", "sum-of-root-to-leaf-binary-numbers"],
    ["2331", "Evaluate Boolean Binary Tree", "evaluate-boolean-binary-tree"],
    ["100", "Same Tree", "same-tree"],
    ["101", "Symmetric Tree", "symmetric-tree"],
    ["226", "Invert Binary Tree", "invert-binary-tree"],
    ["637", "Average of Levels in Binary Tree", "average-of-levels-in-binary-tree"]
  ],
  28: [
    ["993", "Cousins in Binary Tree", "cousins-in-binary-tree"],
    ["617", "Merge Two Binary Trees", "merge-two-binary-trees"],
    ["572", "Subtree of Another Tree", "subtree-of-another-tree"],
    ["108", "Convert Sorted Array to Binary Search Tree", "convert-sorted-array-to-binary-search-tree"],
    ["653", "Two Sum IV - Input is a BST", "two-sum-iv-input-is-a-bst"],
    ["222", "Count Complete Tree Nodes", "count-complete-tree-nodes"],
    ["863", "All Nodes Distance K in Binary Tree", "all-nodes-distance-k-in-binary-tree"],
    ["129", "Sum Root to Leaf Numbers", "sum-root-to-leaf-numbers"],
    ["1448", "Count Good Nodes in Binary Tree", "count-good-nodes-in-binary-tree"],
    ["102", "Binary Tree Level Order Traversal", "binary-tree-level-order-traversal"],
    ["199", "Binary Tree Right Side View", "binary-tree-right-side-view"],
    ["107", "Binary Tree Level Order Traversal II", "binary-tree-level-order-traversal-ii"],
    ["103", "Binary Tree Zigzag Level Order Traversal", "binary-tree-zigzag-level-order-traversal"],
    ["515", "Find Largest Value in Each Tree Row", "find-largest-value-in-each-tree-row"],
    ["429", "N-ary Tree Level Order Traversal", "n-ary-tree-level-order-traversal"],
    ["1161", "Maximum Level Sum of a Binary Tree", "maximum-level-sum-of-a-binary-tree"],
    ["513", "Find Bottom Left Tree Value", "find-bottom-left-tree-value"]
  ],
  29: [
    ["1302", "Deepest Leaves Sum", "deepest-leaves-sum"],
    ["2415", "Reverse Odd Levels of Binary Tree", "reverse-odd-levels-of-binary-tree"],
    ["455", "Assign Cookies", "assign-cookies"],
    ["860", "Lemonade Change", "lemonade-change"],
    ["1005", "Maximize Sum Of Array After K Negations", "maximize-sum-of-array-after-k-negations"],
    ["1710", "Maximum Units on a Truck", "maximum-units-on-a-truck"],
    ["976", "Largest Perimeter Triangle", "largest-perimeter-triangle"],
    ["1221", "Split a String in Balanced Strings", "split-a-string-in-balanced-strings"],
    ["2037", "Minimum Number of Moves to Seat Everyone", "minimum-number-of-moves-to-seat-everyone"],
    ["1217", "Min Cost to Move Chips to The Same Position", "minimum-cost-to-move-chips-to-the-same-position"],
    ["1403", "Minimum Subsequence in Non-Increasing Order", "minimum-subsequence-in-non-increasing-order"],
    ["605", "Can Place Flowers", "can-place-flowers"],
    ["134", "Gas Station", "gas-station"],
    ["55", "Jump Game", "jump-game"],
    ["452", "Minimum Number of Arrows to Burst Balloons", "minimum-number-of-arrows-to-burst-balloons"],
    ["763", "Partition Labels", "partition-labels"],
    ["881", "Boats to Save People", "boats-to-save-people"]
  ],
  30: [
    ["1561", "Maximum Number of Coins You Can Get", "maximum-number-of-coins-you-can-get"],
    ["1971", "Find if Path Exists in Graph", "find-if-path-exists-in-graph"],
    ["997", "Find the Town Judge", "find-the-town-judge"],
    ["1791", "Find Center of Star Graph", "find-center-of-star-graph"],
    ["463", "Island Perimeter", "island-perimeter"],
    ["733", "Flood Fill", "flood-fill"],
    ["547", "Number of Provinces", "number-of-provinces"],
    ["133", "Clone Graph", "clone-graph"],
    ["200", "Number of Islands", "number-of-islands"],
    ["841", "Keys and Rooms", "keys-and-rooms"],
    ["695", "Max Area of Island", "max-area-of-island"],
    ["1020", "Number of Enclaves", "number-of-enclaves"],
    ["994", "Rotting Oranges", "rotting-oranges"],
    ["542", "01 Matrix", "01-matrix"],
    ["797", "All Paths From Source to Target", "all-paths-from-source-to-target"],
    ["1557", "Minimum Number of Vertices to Reach All Nodes", "minimum-number-of-vertices-to-reach-all-nodes"],
    ["1905", "Count Sub Islands", "count-sub-islands"]
  ]
};

days.forEach((topics, index) => {
  const card = document.createElement("article");
  card.className = "day-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Day ${index + 1}: ${topics.join(", ")}`);

  const topicMarkup = topics.map(topic => `
    <div class="topic">
      <span class="topic-icon">${topicIcons[topic] || "•"}</span>
      <span>${topic}</span>
    </div>
  `).join("");

  card.innerHTML = `
    <span class="day-label">DAY</span>
    <span class="day-number">${String(index + 1).padStart(2, "0")}</span>
    <div class="topics">${topicMarkup}</div>
    <div class="problem-count"><strong>17</strong> problems</div>
  `;

  const activate = () => {
    document.querySelectorAll(".day-card").forEach(item => item.classList.remove("active"));
    card.classList.add("active");
    window.location.hash = `day-${index + 1}`;
  };

  card.addEventListener("click", activate);
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  });

  grid.appendChild(card);
});

function renderProblems(dayNumber, query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const problems = dayProblems[dayNumber] || [];
  const filteredProblems = problems.filter(([number, title]) =>
    `${number} ${title}`.toLowerCase().includes(normalizedQuery)
  );

  problemList.innerHTML = filteredProblems.map(([number, title, slug]) => `
    <article class="problem-row">
      <div>
        <p class="problem-title"><span class="problem-number">${number}.</span>${title}</p>
        <span class="problem-source">LeetCode</span>
      </div>
      <a class="solve-button" href="https://leetcode.com/problems/${slug}/" target="_blank" rel="noopener noreferrer">
        Solve <span aria-hidden="true">↗</span>
      </a>
    </article>
  `).join("");

  noResults.hidden = filteredProblems.length !== 0;
  noResults.textContent = problems.length === 0
    ? "Problems for this day are not available yet."
    : "No matching problems found.";
}

function showRoute() {
  const match = window.location.hash.match(/^#day-(\d+)$/);
  const dayNumber = match ? Number(match[1]) : null;
  const isDayRoute = dayNumber >= 1 && dayNumber <= days.length;

  practiceSection.hidden = isDayRoute;
  detailSection.hidden = !isDayRoute;

  if (!isDayRoute) {
    document.title = "TAP Academy - DSA Practice Hub";
    return;
  }

  const topics = days[dayNumber - 1];
  detailDay.textContent = `DAY ${dayNumber} OF 30`;
  detailTopicIcon.textContent = topicIcons[topics[0]] || "•";
  detailTitle.textContent = topics.join(" · ");
  detailCount.textContent = "17 problems";
  document.title = `Day ${dayNumber} - ${topics.join(" · ")}`;

  previousDayLink.href = dayNumber === 1 ? "#practice" : `#day-${dayNumber - 1}`;
  previousDayLink.textContent = dayNumber === 1 ? "← Back to 30-day plan" : `← Day ${dayNumber - 1}`;
  nextDayLink.href = dayNumber === 30 ? "#practice" : `#day-${dayNumber + 1}`;
  nextDayLink.textContent = dayNumber === 30 ? "Back to 30-day plan →" : `Day ${dayNumber + 1} →`;

  renderProblems(dayNumber, searchInput.value);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

searchInput.addEventListener("input", () => {
  const match = window.location.hash.match(/^#day-(\d+)$/);
  renderProblems(match ? Number(match[1]) : 1, searchInput.value);
});
window.addEventListener("hashchange", showRoute);
showRoute();

const themeButtons = document.querySelectorAll(".theme-button");
const savedTheme = localStorage.getItem("tap-theme");
const initialTheme = savedTheme === "light" ? "light" : "dark";

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("tap-theme", theme);
  themeButtons.forEach(button => {
    const isActive = button.dataset.theme === theme;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

themeButtons.forEach(button => {
  button.addEventListener("click", () => setTheme(button.dataset.theme));
});

setTheme(initialTheme);
