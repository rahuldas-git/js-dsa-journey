const secondLargest = (arr) => {
    let max = arr[0];
    let secondMax = -Infinity;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            secondMax = max;
            max = arr[i];
        } else if (arr[i] > secondMax && arr[i] < max) {
            secondMax = arr[i];
        }
    }

    return secondMax === -Infinity ? -1 : secondMax;
};

console.log(secondLargest([-10, -20, -30]));
// Output: -20