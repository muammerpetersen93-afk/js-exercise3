// TODO: Create a global variable called globalCount
var globalCount = 0
console.log(`${globalCount}`)

// TODO: Create a function that demonstrates local scope
let localscope = function(){
    let myscope = 10
    console.log(`${myscope}`)
}
localscope()
// TODO: Create a function that tries to modify both variables
let modifyVariable = function(){
    myscope = 20
    globalCount = 7
}
modifyVariable()
console.log(myscope)
console.log(globalCount)
// TODO: Create a Student constructor function
function Student(first,last,age,grade){
    this.firstName = first
    this.lastName = last
    this.age = age
    this.grade = grade
   }

// TODO: Create several student instances
const student1 = new Student('John','Boylee',20,12)
const student2 = new Student('Amy','Dick',22,11)
const student3 = new Student('Carl','Johnes',19,9)
const student4 = new Student('Rick','Grime',18,8)
const student5 = new Student('Peter','Pan',24,12)
const student6 = new Student('Davee','Rust',20,12)
const student7 = new Student('Thabo','Xavi',20,12)

console.log(student1)
console.log(student2)
console.log(student3)
console.log(student4)
console.log(student5)
console.log(student6)
console.log(student7)

   

// TODO: Create an object literal with nested properties
let muammer ={
    height: '5,10',
    weight: '52kg',
    race: 'coloured',
    age: '24',
    eye:'green',
    haircolour: 'black',
    hairtype: 'wavy'
}
console.log(muammer);
console.log(hair);
console.log(colour);
console.log(muammer.hair.colour)