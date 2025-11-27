

const randomExp = (scale=1)=>{
    let n = 1
    while (true) {
        if (Math.random() > 1/(scale+1)) return n
        n *= 2*scale
    }
}

const load = 1000 //How many iteration per batch, higher values cause more strain on cpu
const logDelay = 500 //How many batches must be calculated before values are logged
const scale = 1//Increases the efficiency of the sim but at a decreased accuracy

function calculate(size = 1000) {
    let total = 0
    for (let i = 0; i < size; i++) {
        total += randomExp(scale)
    }
    return {total, size}
}

let sum = 0
let length = 0
let iterations = 0
const recursion = async ()=>{
    const {total, size} = calculate(load)
    iterations += 1
    sum += total
    length += size
    if (iterations >= logDelay) {
        console.log((sum/length).toFixed(2), sum, length)
        iterations -= logDelay
    }
    setTimeout(recursion, 0)
}
recursion()

//How do i stop this from causing lag
