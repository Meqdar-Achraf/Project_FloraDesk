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
const nouvellePlante = {}


let plants = []
let idPlant


// recuperation des donnees
function getdata(){
     fetch("../data/plants.json")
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
    ModifyEvent(data)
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
        modal.close()
    })
}
function openModal(button){
    document.getElementById(button).addEventListener('click', event=>{
        modal.showModal()
        changeModal('AddPlant','Modifier','ModifyTitle','AddTitle')

    })
}
openModal('AjouterPlante')
closeModal('cancel')
closeModal('AddPlant')
closeModal('closeModal')

// ajouter plante
function PlantValues(plantObject){
    plantObject.name = formulaire.PlantName.value
    plantObject.scientificName = formulaire.ScientificName.value
    plantObject.category = formulaire.selectCategory.value
    plantObject.price = Number(formulaire.Prixunitaire.value)
    plantObject.quantity = Number(formulaire.Quantity.value)
    plantObject.image = formulaire.image.value
    plantObject.exposition = selectExposition()
    return nouvellePlante
}

AddButton.addEventListener('click', ()=>{
    plants.push(PlantValues(nouvellePlante))
    Succes()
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
        confirmation(plants)
        }) 
    })
}

function confirmation(plants){
    Swal.fire({
      title: "Alert ",
      text: "Vouillez confirmer cette operation ?",
      icon: "warning",
      confirmButton :"btn btn-success",
      showCancelButton: true
    })
    .then(result => {
        if(result.isConfirmed){
        const index = plants.findIndex(plant => plant.id === idPlant)
        plants.splice(index, 1)
        cradContainer.replaceChildren()
        displayPlantsCard(plants)
        Succes()
        }
    })
}

function Succes(){
        Swal.fire({
      title: "Success",
      icon: "success",
    })
}

// modification 
function changeModal(fbutton,sbutton,ftitle,stitle){
    const Button = document.getElementById(fbutton)
    const secButton = document.getElementById(sbutton)
    const Title = document.getElementById(ftitle)
    const SecTitle = document.getElementById(stitle)
    Button.classList.remove('hidden')
    secButton.classList.add('hidden')
    Title.classList.add('hidden')
    SecTitle.classList.remove('hidden')
}

function ModifyEvent(plants){
    const ModificationButtons = document.querySelectorAll('.modPlant')
    ModificationButtons.forEach(button=>{
        button.addEventListener('click', event => {
            const plant = plants.find(plant => plant.id == event.target.dataset.plant)
            modal.showModal()
            changeModal('Modifier','AddPlant','AddTitle','ModifyTitle')
            fillModal(plant)
            modifyPlant(plant, plants)
        })
    })
}
function modifyPlant(plant,data){
    document.getElementById('Modifier').addEventListener('click', ()=>{
        PlantValues(plant)
        modal.close()
        cradContainer.replaceChildren()
        displayPlantsCard(data)
        Succes()
    }) 
}

function fillModal(plant){
    formulaire.PlantName.value = plant.name
    formulaire.ScientificName.value = plant.scientificName
    formulaire.selectCategory.value = plant.category 
    formulaire.Prixunitaire.value = plant.price
    formulaire.Quantity.value = plant.quantity 
    formulaire.image.value = plant.image
    checkBoxes.forEach(radio => {
    if(radio.value == plant.exposition){radio.nextElementSibling.classList.add('bg-[#EDF5E8]', 'border-2', 'font-bold', 'text-base')}
    })
}

