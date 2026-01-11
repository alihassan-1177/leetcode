function debounce(func, delay) {
    let timeout = null
    return function () {
        let args = arguments
        if (timeout != null) {
            clearTimeout(timeout)
        }
        timeout = setTimeout(function () {
            func(...args)
        }, delay)
    }
}