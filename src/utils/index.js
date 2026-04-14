export function debounce(fn, delay) {
    let timerId
    return function (...arg) {
        clearTimeout(timerId)
        let That = this
        timerId = setTimeout(() => {
            console.log('arg', arg)
            fn.apply(That, arg)
        }, delay);
    }

}
