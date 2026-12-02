let number = 0
let cronometro
let intevalo = null
const h1 = document.querySelector('#display')

function fomatarTempo(){
    const hrs = Math.floor(number / 360000)
    const min = Math.floor((number % 360000) / 6000)
    const sec = Math.floor((number % 6000) / 100)
    const ms = number % 100

    return [hrs, min, sec, ms]
    .map(unidade => String(unidade).padStart(2, '0'))
    .join(':')
}


function start(){
    if(intevalo !== null) return

        cronometro = setInterval(() => {
            number++
            h1.innerHTML = fomatarTempo()
        }, 10)

        console.log('Cronômetro iniciado')
}

function pause(){
    clearInterval(cronometro)
    cronometro = null
    console.log('Cronômetro pausado')
}

function reset(){
    clearInterval(cronometro)
    cronometro = null
    number = 0
    h1.innerHTML = '00:00:00:00'

    console.log('Cronômetro resetado')
}