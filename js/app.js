const localStoragePlants = localStorage.getItem("plants")
const cradContainer = document.getElementById('inventaire-Plantes')
const TotalReferences = document.getElementById('TotalReferences')
const QuantityGlobale = document.getElementById('QuantityGlobale')
const outofStock = document.getElementById('outOfStock')
const ValeurFinanciere = document.getElementById('ValeurFinanciere')
const searchPlantInput = document.getElementById('searchPlant')
const Categoryfilter = document.getElementById('plantCategory')
const SortBy = document.getElementById('PlanteSort')
const modal = document.getElementById('Modal')
const formulaire = document.getElementById('plantInformation')
const AddButton = document.getElementById('AddPlant')
const checkBoxes = document.querySelectorAll('.checkboxIput')
const city = document.getElementById('searchCity')
const rechercheity = document.getElementById('Rechercherity')
const weatherInfo = document.getElementById('weatherInfo')


const nameRegax = /^[a-zA-Z]+(?: [a-zA-Z]+)?$/
const scientNameRegax = /^[a-zA-Z]+(?: [a-zA-Z]+)?$/
const quantityPrixRegax = /^\d+$/

export let plants = JSON.parse(localStoragePlants)
let idPlant
let plantToModify
let weatherMessage
let condition
let messageTitle
let nouvellePlante = {}


// recuperation des donnees
getdata()
async function getdata(){
    try {
        if (!plants){
            const response = await fetch("../data/plants.json")
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`)
            const data = await response.json()
            plants = [...data.plants]
        }
        console.log(plants[1])
        displayPlantsCard(plants)
        RacherchePlante(plants)
        categoryFilter(plants)
        selectSortType(plants) 
    } catch (error){console.error(error.message)}
}

function displayPlantsCard(data){
    data.forEach(plant => {
        const article = document.createElement('article')
        article.classList.add('shadow', 'shadow-lg', 'bg-white', 'rounded-2xl')
        article.append(Cardimage(plant), CardInfo(plant))
        cradContainer.appendChild(article)
    });
    displayReference(plants)
    displayQuantityGlobale(plants)
    displayValeurFinanciere(plants)
    plantHorsStock(data)
    deletevent(plants)
    modifyPlant(plants)
    localStorage.setItem("plants", JSON.stringify(plants))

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
    
    const alert = document.createElement('i')
    alert.classList.add('fa-solid','fa-triangle-exclamation', 'text-yellow-500')

    if (plant.quantity <= 5){
        StockUnities.appendChild(alert)
        StockUnities.classList.add('border-2', 'border-red-200', 'rounded-lg', 'px-5')

    }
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
    const refernces = new Set(data.map(plant=> plant.id))
    TotalReferences.textContent = refernces.size
}

function displayQuantityGlobale(data){
    const quantity = data.reduce((cum , plant)=> cum + plant.quantity , 0)
     
    QuantityGlobale.textContent = quantity
    outofStock.textContent = `${plantHorsStock(data).length} références nécessitent une attention`
}
function displayValeurFinanciere(data){
    const inventoryValue = data.reduce((value, plant)=> value + (plant.quantity * plant.price), 0)
    ValeurFinanciere.textContent = `${inventoryValue} DH`
}

// recherche , filrage , tri
function RacherchePlante(Plants){
    searchPlantInput.addEventListener('input', event=>{
        const searchResult = Plants.filter(plant => plant.name.toLowerCase().includes(event.target.value.toLowerCase()) || plant.scientificName.toLowerCase().includes(event.target.value.toLowerCase())) 
        cradContainer.replaceChildren()
        if(!searchResult.length)  cradContainer.appendChild(zeroResults(event.target.value))
        categoryFilter(searchResult)
        selectSortType(searchResult)
        Categoryfilter.selectedIndex = 0
        SortBy.selectedIndex = 0
        displayPlantsCard(searchResult)
    })
}

function categoryFilter(plants){
    Categoryfilter.addEventListener('change', event=>{
        const filterResult = plants.filter(plant => {
                if(event.target.value === 'all') return plants
                return plant.category.toLowerCase() == (event.target.value.toLowerCase())
            })
        cradContainer.replaceChildren()
        selectSortType(filterResult)          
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
// closeModal('AddPlant')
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
    return plantObject
}

AddButton.addEventListener('click', ()=>{
    nouvellePlante.id = `plt-${Date.now()}`
    console.log(RegaxApplication())
    if(RegaxApplication()){
        plants.push(PlantValues(nouvellePlante))
        nouvellePlante = {}
        Succes()
        modal.close()
        displayPlantsCard(plants)
        formulaire.reset()
        console.log(plants)
    }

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
            plantToModify = plants.find(plant => plant.id == event.target.dataset.plant)
            modal.showModal()
            changeModal('Modifier','AddPlant','AddTitle','ModifyTitle')
            fillModal(plantToModify)
        })
    })
}
function modifyPlant(data){
    ModifyEvent(data) 
    document.getElementById('Modifier').addEventListener('click', event=>{
        // event.preventDefault()
        plantToModify = PlantValues(plantToModify)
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

// display weather
getCity()
function getCity(){
    rechercheity.addEventListener('click', async ()=>{
        loader().classList.remove('hidden')
        weatherInfo.classList.add('hidden')
        try {

           const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city.value}&count=1`) 
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`)
            const data = await response.json()
            const resultat = data.results
            const {country_code: country, name: cityName, latitude: latitude, longitude: longitude} = resultat[0]
            getWeatherData(latitude,longitude,cityName)
        }catch (error){
            if (document.getElementById('meteoArticle').firstElementChild.id == 'loader') document.getElementById('meteoArticle').firstElementChild.remove()
            weatherInfo.classList.remove('hidden')
            
            Swal.fire({
                icon: 'info',
                title: 'Oops',
                text: `Nous avons trouvé 0 résultat pour votre recherche « ${city.value} »`
            })
            city.value = ''
            console.error(error)}
    })
}

async function getWeatherData(latitude, longitude,city){
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=apparent_temperature,weather_code,temperature_2m,wind_speed_10m,precipitation,is_day,rain,relative_humidity_2m&timezone=auto`)
    const data = await response.json()
    if (document.getElementById('meteoArticle').firstElementChild.id == 'loader') document.getElementById('meteoArticle').firstElementChild.remove()
    weatherInfo.classList.remove('hidden')
    weatherCardInfo(data,city)

}

function weatherCardInfo(weather,city){
    skycondition(weather.current.weather_code)
    document.getElementById('city').textContent = `${city}`
    document.getElementById('Temperature').textContent = `${weather.current.temperature_2m} ${weather.current_units.temperature_2m}`
    document.getElementById('wind').textContent = `${weather.current.wind_speed_10m} ${weather.current_units.wind_speed_10m}`
    document.getElementById('feelsLike').textContent = `Feels like ${weather.current.apparent_temperature} ${weather.current_units.apparent_temperature}`
    document.getElementById('precipitation').textContent = `précipitations ${weather.current.precipitation} ${weather.current_units.precipitation}`
    document.getElementById('skyCondition').textContent = `${condition}`
    document.getElementById('entretienmsg').textContent = weatherMessage
    document.getElementById('Overview').textContent = messageTitle
}

function skycondition(code){
    if(code == 0 || code == 1){
        messageTitle = 'Une journée ensoleillée. Accordez un peu plus d’attention à vos plantes.'
        weatherMessage = 'Vérifiez l’humidité du sol avant d’arroser. Éloignez les plantes d’intérieur fragiles du soleil direct de l’après-midi et arrosez les herbes aromatiques tôt.'
        condition =  'Ensoleillé';
    }
    else if(code == 2 || code == 3){
        messageTitle = 'Une journée nuageuse mais douce. Vos plantes profitent d’une lumière tamisée idéale.'
        weatherMessage = 'L’évaporation est plus lente qu’en plein soleil : touchez la terre en surface avant d’ajouter de l’eau. C’est le moment parfait pour vaporiser légèrement le feuillage des plantes tropicales.'
        condition =  'Partiellement nuageux';
    }
    else if(code == 48 || code == 45 ){
        messageTitle = 'Une journée brumeuse et humide. L’air ambiant est déjà chargé en eau.'
        weatherMessage = 'Réduisez les arrosages aujourd’hui pour éviter l’excès d’humidité au niveau des racines. Assurez une bonne aération autour de vos plantes d’intérieur pour prévenir l’apparition de moisissures.'
        condition =  'Brouillard '
    }
    else if(code ==51 || code ==53 || code >= 55 && code <= 57){
        messageTitle = 'Une journée sous une pluie fine. La nature se charge d’hydrater vos espaces extérieurs.'
        weatherMessage = 'Laissez vos plantes d’extérieur profiter de cette eau douce, mais videz les soucoupes si l’eau stagne. Pour vos plantes d’intérieur, gardez votre rythme habituel tout en surveillant la luminosité plus faible.'
        condition =  'Pluie fine'
    }
    else if(code ==61 || code ==63 || code >= 65 && code <= 67 ){
        messageTitle = 'Une journée pluvieuse. Vos plantes d’extérieur reçoivent un arrosage généreux.'
        weatherMessage = 'Suspendre tout arrosage en extérieur est recommandé aujourd’hui. Vérifiez que les pots sur le balcon ou le rebord de fenêtre drainent bien l’excès d’eau afin de protéger les racines.'
        condition =  'Averses '
    }
    else if(code ==80 || code ==81 || code == 82){
        messageTitle = 'Une journée pluvieuse. Vos plantes d’extérieur reçoivent un arrosage généreux.'
        weatherMessage = 'Suspendre tout arrosage en extérieur est recommandé aujourd’hui. Vérifiez que les pots sur le balcon ou le rebord de fenêtre drainent bien l’excès d’eau afin de protéger les racines.'
        condition =  'Pluie'
    }
    else if(code ==71|| code == 73 ||code == 75||code == 77||code== 85||code== 86){
        messageTitle = 'Une journée froide et hivernale. Vos plantes entrent en période de repos et demandent de la douceur.'
        weatherMessage = 'Protégez les pots extérieurs les plus sensibles du gel et rentrez les espèces fragiles. À l’intérieur, éloignez vos plantes des courants d’air froid et des radiateurs trop secs.'
        condition =  'Neige'
    }
    else if(code ==95 || code ==96 || code == 99){
        messageTitle = 'Une journée orageuse. Le vent et les fortes pluies peuvent fragiliser vos cultures.'
        weatherMessage = 'Mettez à l’abri les plantes en pot légères, les jeunes pousses et les tiges hautes pour éviter qu’elles ne cassent. Attendez le retour au calme avant de vérifier l’état du terreau.'
        condition =  'Orage'
    }
}

// calcule de plantes hors stock

export function plantHorsStock(plants){
    const HorsStock = plants.filter(plant => plant.quantity <= 5)
    return HorsStock;
}



// no resultats trouver
function zeroResults(search){
    const zerocard = document.createElement('div')
    zerocard.classList.add('md:col-span-2', 'lg:col-span-3', 'border-2', 'border-[#E2E8DF]', 'rounded-2xl', 'h-50', 'flex', 'flex-col', 'gap-5', 'items-center', 'justify-center')
    const title = document.createElement('h2')
    title.classList.add('font-extrabold', 'text-2xl')
    const paragraphe = document.createElement('p')
    paragraphe.classList.add('font-semibold', 'text-base', 'px-10', 'text-center')
    title.textContent = 'Oops!'
    paragraphe.textContent = `Nous avons trouvé 0 résultat pour votre recherche « ${search} »`

    zerocard.append(title, paragraphe)
    return zerocard
}


function RegaxApplication(){
    if(!nameRegax.test(formulaire.PlantName.value)){
        formulaire.PlantName.classList.add('border-2', 'border-red-500')
        return false
    }
    else if(!scientNameRegax.test(formulaire.ScientificName.value)){
        formulaire.ScientificName.classList.add('border-2', 'border-red-500')
        return false
    }
    else if(!quantityPrixRegax.test(Number(formulaire.Prixunitaire.value))){
        formulaire.Prixunitaire.classList.add('border-2', 'border-red-500')
        return false
    }
    else if(!quantityPrixRegax.test(formulaire.Quantity.value)){
        formulaire.Quantity.classList.add('border-2', 'border-red-500')
        return false        
    }
    if(nameRegax.test(formulaire.PlantName.value) || nameRegax.test(formulaire.PlantName.value) || quantityPrixRegax.test(Number(formulaire.Prixunitaire.value)) || quantityPrixRegax.test(formulaire.Quantity.value)){
        formulaire.PlantName.classList.remove( 'border-red-500')
        formulaire.ScientificName.classList.remove( 'border-red-500')
        formulaire.Prixunitaire.classList.remove( 'border-red-500')
        formulaire.Quantity.classList.remove( 'border-red-500')
        return true
    }
}

function loader(){
    const loader = document.createElement('div')
    loader.setAttribute('id', 'loader')
    loader.classList.add('hidden','w-10', 'h-10', 'border-4', 'border-t-blue-500', 'border-gray-300', 'rounded-full', 'animate-spin', 'my-10', 'ml-20')
    document.getElementById('meteoArticle').insertBefore(loader,weatherInfo)
    return loader
}

const Youssoufiacity = {
    latitude:32.24634,
    longitude:-8.52941,
    name:'Youssoufia'
}
getWeatherData(Youssoufiacity.latitude, Youssoufiacity.longitude, Youssoufiacity.name)






