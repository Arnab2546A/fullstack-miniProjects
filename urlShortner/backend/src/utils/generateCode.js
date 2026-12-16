const values= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
const generateCode=()=>{
let generatedValue=""
for(let i=0;i<6;i++){
    generatedValue+=values.charAt(Math.floor(Math.random()*values.length))
}
console.log(generatedValue)
return generatedValue
}

export default generateCode;