class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isSubsequence(s, t) {
        if(s.length === 0){
            return true;
        }
        let left = 0;
        let right = 0;

        while (right<t.length && left <s.length){
            if(s[left] === t[right]){
                if(left === s.length - 1){
                    return true;
                }
                left++;
                right++;
            } else {
                right++;
            }
        }
        return false;
    }
}
