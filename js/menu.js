
document.getElementById('Dashboardmenu').addEventListener('click', ()=>{
    document.getElementById('Dashboard').scrollIntoView({behavior: 'smooth'})
})
document.getElementById('weathermenu').addEventListener('click', ()=>{
    document.getElementById('weatherSection').scrollIntoView({behavior: 'smooth'})
})
document.getElementById('inventairemenu').addEventListener('click', ()=>{
    document.getElementById('inventaire').scrollIntoView({behavior: 'smooth'})
})
document.getElementById('analysesBoursièresmenu').addEventListener('click', ()=>{
    document.getElementById('analysesBoursières').scrollIntoView({behavior: 'smooth'})
})


document.getElementById('menu').addEventListener('focus',()=>{
    document.getElementById('menuList').classList.remove('hidden')
    document.getElementById('sideBar').classList.remove('flex')
    document.getElementById('sideBar').classList.add('pb-10', 'rounded-e-2xl', 'h-[100vh]')
    document.getElementById('sideBar').classList.replace('w-[100vw]', 'w-[70vw]')
    document.getElementById('menu').classList.add('text-[#103F29]')
    document.getElementById('menuStatus').classList.remove('hidden')
})
document.getElementById('menu').addEventListener('blur',()=>{
    document.getElementById('menuList').classList.add('hidden')
    document.getElementById('sideBar').classList.add('flex')
    document.getElementById('sideBar').classList.remove('pb-10', 'rounded-e-2xl', 'h-[100vh]')
    document.getElementById('sideBar').classList.replace( 'w-[70vw]','w-[100vw]' )
    document.getElementById('menu').classList.remove('text-[#103F29]')
    document.getElementById('menuStatus').classList.add('hidden')
})
