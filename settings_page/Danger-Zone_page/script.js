const cancelBtn = document.getElementById('cancel-btn')
const cancelReset = document.getElementById('cancel-reset')
const resetBtn = document.getElementById('reset-btn')
const deleteBtn = document.getElementById('delete-btn')
const deleteModal = document.getElementById('delete-modal')
const resetModal = document.getElementById('reset-modal')




cancelReset.addEventListener('click', () =>{
    resetModal.style.display='none'
})
cancelBtn.addEventListener('click', () => {
    deleteModal.style.display = 'none'
    
   
})
resetBtn.addEventListener('click',()=>{
    resetModal.style.display = 'block'
    console.log("reset me")
})
deleteBtn.addEventListener('click', () => {
    deleteModal.style.display = 'block'
    console.log("delete me")
})  

window.addEventListener('click',(e)=>{
     if(e.target===deleteModal){
            deleteModal.style.display='none'
        }
    if(e.target===resetModal){
            resetModal.style.display='none'
        }
})