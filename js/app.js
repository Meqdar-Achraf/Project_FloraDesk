getdata()
const cradContainer = document.getElementById('inventaire-Plantes')
const TotalReferences = document.getElementById('TotalReferences')
// recuperation des donnees
async function getdata(){
await fetch("../data/plants.json")
    .then(response => {
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`)
        return response.json()})
    .then(data => {
        displayPlantsCard(data.plants)
        console.log(data.plants[1])
        displayReference(data.plants)
    })
    .catch((error)=>console.error(error.message))
}

function displayPlantsCard(data){
    data.forEach(plant => {
        const article = document.createElement('article')
        article.classList.add('shadow', 'shadow-lg', 'bg-white', 'rounded-2xl')
        article.append(Cardimage(plant), CardInfo(plant))
        cradContainer.appendChild(article)
    });
}

function Cardimage(plant){
    const photo = document.createElement('img')
    photo.setAttribute('src',  `${plant.image}`)
    photo.setAttribute('alt', `${plant.name}`)
    photo.classList.add("rounded-t-xl", "h-50", "w-100" )
    return photo
}
function CardInfo(plant){
    const PlantInfo = document.createElement('div')
    PlantInfo.classList.add('pt-2', 'px-2')

    const divInfo =  document.createElement('div')

    const PlantName = document.createElement('p')
    PlantName.classList.add("flex", "justify-between", "font-semibold", "text-[#18382B]", "text-xl")
    PlantName.textContent = `${plant.name}`
    
    const PlantCategory = document.createElement('span')
    PlantCategory.classList.add('font-medium', 'text-[#44634E]', 'text-base', 'px-2', 'bg-[#EFF5EB]', 'rounded-xl')
    PlantCategory.textContent = `${plant.category}`
    
    const PlantScientificName = document.createElement('h4')
    PlantScientificName.classList.add('font-normal', 'text-[#65736A]', 'text-base', 'my-2')
    PlantScientificName.textContent = `${plant.scientificName}`

    PlantName.appendChild(PlantCategory)
    divInfo.append(PlantName, PlantCategory)
    PlantInfo.append(divInfo, PlantStockInfo(plant), CardButton(plant))
    return PlantInfo
}

function PlantStockInfo(plant){
    const StockDetails = document.createElement('div')
    StockDetails.classList.add('flex', 'justify-between' )

    const StockQuantity = document.createElement('p')
    StockQuantity.classList.add('font-normal', 'text-[#65736A]', 'text-sm', 'flex', 'flex-col')
    StockQuantity.textContent = 'En stocke: '

    const StockUnities = document.createElement('span')
    StockUnities.classList.add('font-medium', 'text-[#18382B]', 'text-xl')
    StockUnities.textContent = `${plant.quantity} Unités`

    StockQuantity.appendChild(StockUnities)

    const StockPrice = document.createElement('p')
    StockPrice.classList.add('font-normal', 'text-[#65736A]', 'text-sm', 'flex', 'flex-col')
    StockPrice.textContent = 'En stocke: '

    const unityPrice = document.createElement('span')
    unityPrice.classList.add('font-medium', 'text-[#18382B]', 'text-xl')
    unityPrice.textContent = `${plant.price} DH`

    StockPrice.appendChild(unityPrice)
    StockDetails.append(StockQuantity, StockPrice)
    return StockDetails
}

function CardButton(plant){
    const buttonsContainer = document.createElement('div')
    buttonsContainer.classList.add('my-4', 'grid', 'grid-cols-3', 'gap-3')

    const ModifyButton = document.createElement('button')
    ModifyButton.classList.add('col-span-2', 'bg-sky-500', 'rounded-xl', 'py-2', 'font-semibold')
    ModifyButton.setAttribute('type', 'button')
    ModifyButton.setAttribute('data-plant', `${plant.id}`)
    ModifyButton.textContent = 'Modifier'
    
    const deleteButtons = document.createElement('button')
    deleteButtons.classList.add('col-span-1', 'bg-red-500', 'rounded-xl', 'py-2', 'font-semibold')
    deleteButtons.setAttribute('type', 'button')
    deleteButtons.setAttribute('data-plant', `${plant.id}`)
    deleteButtons.textContent = 'supprimer'

    buttonsContainer.append(ModifyButton, deleteButtons)
    return buttonsContainer
}

function displayReference(data){
    const NombreReference = new Set(data.map(plant => plant.id))
    TotalReferences.textContent = NombreReference.size
    // return NombreReference.size;
}