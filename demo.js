//快速排序
var arr = [9, 4, 6, 2, 7, 3, 8, 5]

function quickSort(arr) {
    if (arr == null || arr.length == 0) return []
    let leader = arr[0]
    let left = []
    let right = []
    for (var i = 1; i < arr.length; i++) {
        if (arr[i] < leader) {
            left.push(arr[i])
        } else {
            right.push(arr[i])
        }
    }

    left = quickSort(left)
    right = quickSort(right)
    left.push(leader)

    return left.concat(right)
}

console.log(12,quickSort(arr))