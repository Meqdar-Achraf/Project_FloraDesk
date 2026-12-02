getdata()
const cradContainer = document.getElementById('inventaire-Plantes')
const TotalReferences = document.getElementById('TotalReferences')
const QuantityGlobale = document.getElementById('QuantityGlobale')
const ValeurFinanciere = document.getElementById('ValeurFinanciere')
const searchPlantInput = document.getElementById('searchPlant')
const Categoryfilter = document.getElementById('plantCategory')
const SortBy = document.getElementById('PlanteSort')
const modal = document.getElementById('Modal')
const formulaire = document.getElementById('plantInformation')
const AddButton = document.getElementById('AddPlant')
const checkBoxes = document.querySelectorAll('.checkboxIput')

let plants = []
let idPlant


// recuperation des donnees
async function getdata(){
await fetch("../data/plants.json")
    .then(response => {
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`)
        return response.json()})
    .then(data => { plants = [...data.plants]; return plants})
    .then(plants => {
        console.log(plants[1])
        displayPlantsCard(plants)
        RacherchePlante(plants)
        categoryFilter(plants)
        selectSortType(plants)
        // displayReference(plants)
        // displayQuantityGlobale(plants)
        // displayValeurFinanciere(plants)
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
    deletevent(data)
    displayReference(data)
    displayQuantityGlobale(data)
    displayValeurFinanciere(data)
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
    divInfo.append(PlantName, PlantScientificName)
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
    ModifyButton.classList.add('col-span-2', 'bg-sky-500', 'rounded-xl', 'py-2', 'font-semibold', 'modPlant', 'cursor-pointer')
    ModifyButton.setAttribute('type', 'button')
    ModifyButton.setAttribute('data-plant', `${plant.id}`)
    ModifyButton.textContent = 'Modifier'
    
    const deleteButtons = document.createElement('button')
    deleteButtons.classList.add('col-span-1', 'bg-red-500', 'rounded-xl', 'py-2', 'font-semibold', 'delPlant', 'cursor-pointer')
    deleteButtons.setAttribute('type', 'button')
    deleteButtons.setAttribute('data-plant', `${plant.id}`)
    deleteButtons.textContent = 'supprimer'

    buttonsContainer.append(ModifyButton, deleteButtons)
    return buttonsContainer
}

// display statistics
function displayReference(data){
    TotalReferences.textContent = data.length
}

function displayQuantityGlobale(data){
    const quantity = data.reduce((cum , plant)=> cum + plant.quantity , 0)
    QuantityGlobale.textContent = quantity
}
function displayValeurFinanciere(data){
    const inventoryValue = data.reduce((value, plant)=> value + (plant.quantity * plant.price), 0)
    ValeurFinanciere.textContent = `${inventoryValue} DH`
}

// display weather 
// async function getWeather(){
//     const response = await fetch('https://open-meteo.com/en/docs?latitude=33.5883&longitude=-7.6114&hourly=wind_speed_10m#location_and_time')
//     if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`)
//     // const data = await response.json()
//     console.log(response)
//     // console.log(data)
// } 
// getWeather()


// recherche , filrage , tri
function RacherchePlante(Plants){
    searchPlantInput.addEventListener('input', event=>{
        const searchResult = Plants.filter(plant => plant.name.toLowerCase().includes(event.target.value.toLowerCase()) || plant.scientificName.toLowerCase().includes(event.target.value.toLowerCase())) 
        if(!searchResult.length) console.log('nothing')
        cradContainer.replaceChildren()
        displayPlantsCard(searchResult)
    })
}

function categoryFilter(plants){
    Categoryfilter.addEventListener('change', event=>{
        const filterResult = plants.filter(plant => {
                if(event.target.value === 'all') return plants
                return plant.category.toLowerCase() == (event.target.value.toLowerCase())
            })
        if(!filterResult.length) console.log('nothing')
        cradContainer.replaceChildren()
        displayPlantsCard(filterResult)
    })
}

function selectSortType(plants){
    SortBy.addEventListener('change',event=>{
        switch (event.target.value){
            case 'nameUP':
                namesortA_Z(plants)
                break;
            case 'nameDOWN':
                namesortZ_A(plants)
                break;
            case 'PrixUP':
                priceSortUP(plants)
                break;
            case 'PrixDOWN':
                priceSortDAWN(plants)
                break;
            case 'Quantity':
                QuantitySort(plants)
                break;
            default:
                    // cradContainer.replaceChildren()
                    // displayPlantsCard(plants)
                    break;

        }
    })
}
function namesortA_Z(plants){
    plants.sort((PlantA, PlantB) => PlantA.name.localeCompare(PlantB.name))
        cradContainer.replaceChildren()

    displayPlantsCard(plants)
}
function namesortZ_A(plants){
    plants.sort((PlantA, PlantB) => PlantA.name.localeCompare(PlantB.name)).reverse()
    cradContainer.replaceChildren()
    displayPlantsCard(plants)
}
function priceSortUP(plants){
    plants.sort((PlantA, PlantB) => PlantA.price - PlantB.price)
    cradContainer.replaceChildren()
    displayPlantsCard(plants)
}
function priceSortDAWN(plants){
    plants.sort((PlantA, PlantB) => PlantB.price - PlantA.price)
    cradContainer.replaceChildren()
    displayPlantsCard(plants)
}
function QuantitySort(plants){
    plants.sort((PlantA, PlantB) => PlantA.quantity - PlantB.quantity)
    cradContainer.replaceChildren()
    displayPlantsCard(plants)
}


// show && close modal
function closeModal(button){
    document.getElementById(button).addEventListener('click', ()=>{
        modal.classList.add('hidden')
    })
}
function openModal(button){
    document.getElementById(button).addEventListener('click', event=>{
        modal.classList.remove('hidden')
    })
}
openModal('AjouterPlante')
closeModal('cancel')
closeModal('AddPlant')
closeModal('closeModal')

// ajouter plante
function NewPlant(){
    const nouvellePlante = {}
    nouvellePlante.name = formulaire.PlantName.value
    nouvellePlante.scientificName = formulaire.ScientificName.value
    nouvellePlante.category = formulaire.selectCategory.value
    nouvellePlante.price = Number(formulaire.Prixunitaire.value)
    nouvellePlante.quantity = Number(formulaire.Quantity.value)
    nouvellePlante.image = formulaire.imageUrl
    nouvellePlante.exposition = selectExposition()
    return nouvellePlante
}

AddButton.addEventListener('click', ()=>{
    plants.push(NewPlant())
    displayPlantsCard(plants)
})

selectExposition()
function selectExposition(){
    checkBoxes.forEach(checkboxe=>{
        checkboxe.addEventListener('change', event=>{
            removestyle()
            if(event.target.checked){
                event.target.nextElementSibling.classList.add('bg-[#EDF5E8]', 'border-2', 'font-bold', 'text-base')
                return event.target.value
            }
        })  
    }) 
}
function removestyle(){
    checkBoxes.forEach(checkboxe=>{
        checkboxe.nextElementSibling.classList.remove('bg-[#EDF5E8]', 'border-2', 'font-bold', 'text-base')
    })
}

// suppression du card
function deletevent(plants){
    const deleteButtons = document.querySelectorAll('.delPlant')
    deleteButtons.forEach(button=>{
       button.addEventListener('click', event =>{
        idPlant = event.target.dataset.plant
            // deletePlant(plants)
    const index = plants.findIndex(plant => plant.id === idPlant)
    plants.splice(index, 1)
    cradContainer.replaceChildren()
    displayPlantsCard(plants)
        }) 
    })
}

function deletePlant(plants){
    const index = plants.findIndex(plant => plant.id === idPlant)
    plants.splice(index, 1)
    cradContainer.replaceChildren()
    displayPlantsCard(plants)
    // displayReference(plants)
    // displayQuantityGlobale(plants)
    // displayValeurFinanciere(plants)
    
}

