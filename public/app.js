let box = document.getElementById("box")
 
let An = [
   "Apple", "Ant", "Axe"
   ,"Ball", "Bat", "Boy"
   ,"Cat", "Car", "Cup"
  , "Dog", "Door", "Duck"
  , "Elephant", "Egg", "Ear"
  , "Fish", "Fan", "Fox"
  , "Goat", "Gun", "Glass"
  , "Hat", "Hen", "Horse"
  , "Ice", "Ink", "Iron"
  , "Jug", "Jam", "Jet"
  , "Kite", "Key", "King"
  , "Lion", "Lamp", "Leaf"
  , "Man", "Moon", "Mouse"
  , "Net", "Nose", "Nest"
  , "Orange", "Owl", "Ox"
  , "Pen", "Parrot", "Pig"
  , "Queen", "Quill", "Quiz"
  , "Rat", "Ring", "Rose"
  , "Sun", "Ship", "Star"
  , "Tiger", "Table", "Tree"
  , "Umbrella", "Uniform", "Uncle"
  , "Van", "Violin", "Vase"
  , "Watch", "Water", "Wheel"
  , "X-ray", "Xylophone", "Xerox"
  , "Yak", "Yarn", "Yellow"
  , "Zebra", "Zoo", "Zip"
]
let stornewarry = "";
let boolen = false
document.addEventListener("keydown" , function(e){
   boolen = false
    for(var i = 0 ; i < An.length ; i++){
   if(An[i][0] === e.key.toLocaleUpperCase()){
        stornewarry += An[i] +  " ";
    
    boolen = true
    
}
   }

   if(boolen){
       let newData =  stornewarry.trim().split(" ");
       let genInd = Math.floor(Math.random() * newData.length)
       console.log(newData[genInd]);
       box.innerHTML = `
        <h2>${newData[genInd]}</h2>
       `
       stornewarry = ""
       box.style.boxShadow = "15px 20px 5px rgba(55, 47, 82, 0.5)"
}   })        
