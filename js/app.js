async function getdata(){
await fetch("../data/plants.json")
    .then(response => {
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`)
        return response.json()})
    .then(data => console.log(data))
    .catch((error)=>console.error(error.message))
}
getdata()