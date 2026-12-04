import {plantHorsStock,plants} from './app.js'
const criticalStock = document.getElementById('horstockcontainer')
plantHorsStock(plants).forEach(plant => {
    const horstockplant = document.createElement('div')
    horstockplant.classList.add('flex', 'justify-between', 'items-center')
    const buttondiv = document.createElement('div')
    const button = document.createElement('button')

    button.classList.add('font-semibold', 'text-base', 'text-[#14532D]')
    button.textContent  = 'afficher'

    horstockplant.append(horstockCard(plant),buttondiv)
    buttondiv.appendChild(button)

    criticalStock.appendChild(horstockplant)
});

function horstockCard(plant){
    const horstockplantinfo = document.createElement('div')
    const image = document.createElement('img')
    const plantinfo = document.createElement('div')
    const plantname = document.createElement('h3')
    const stock = document.createElement('p')


    
    horstockplantinfo.classList.add('flex', 'items-center', 'gap-5')
    image.setAttribute('src', `${plant.image}`)
    image.setAttribute('alt', `${plant.name}`)
    image.classList.add('w-20', 'rounded-xl')
    plantname.classList.add('font-semibold', 'text-sm', 'text-[#18382B]')
    stock.classList.add('my-2', 'font-medium', 'text-sm', 'text-[#65736A]')

    plantname.textContent = `${plant.name}`
    stock.textContent = `il reste ${plant.quantity} unités`

    plantinfo.append(plantname, stock)
    horstockplantinfo.append(image, plantinfo)
    return horstockplantinfo
}



function aromatiques(plants){
  const totalararomatiques = plants.filter(plant => plant.category == 'Aromatique')
  console.log(totalararomatiques)
  const pourcentagearomatiques =  100 * (totalararomatiques.length / plants.length)
  return pourcentagearomatiques
}
function indoor(plants){
  const totalarindoor = plants.filter(plant => plant.category == `Plante d'intérieur`)
  const pourcentageindoor =  100 * totalarindoor.length / plants.length
  return pourcentageindoor

}
function fruitier(plants){
  const totalarfruitier = plants.filter(plant => plant.category == 'Arbre fruitier')
  const pourcentagefruitier =  100 * totalarfruitier.length / plants.length
  return pourcentagefruitier
}
function Succulente(plants){
  const totalarSucculente = plants.filter(plant => plant.category == 'Succulente')
  const pourcentageSucculente =  100 * totalarSucculente.length / plants.length
  return pourcentageSucculente
}
function ornementale(plants){
  const totalarornementale = plants.filter(plant => plant.category == 'Plante ornementale')
  const pourcentageornementale =  100 * totalarornementale.length / plants.length
  return pourcentageornementale
}

document.getElementById('aromaticpercent').classList.add(`w-[${Number(aromatiques(plants))}%]`)
document.getElementById('indoorpercent').classList.add(`w-[${Number(indoor(plants))}%]`)
document.getElementById('fruitierpercent').classList.add(`w-[${Number(fruitier(plants))}%]`)
document.getElementById('secculentepercent').classList.add(`w-[${Number(Succulente(plants))}%]`)
document.getElementById('ornementalepercent').classList.add(`w-[${Number(ornementale(plants))}%]`)
