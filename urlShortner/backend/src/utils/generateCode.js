const values= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"

let generatedCode=""
for(let i=0;i<6;i++){
    generatedCode+=values.charAt(Math.floor(Math.random()*values.length))
}
console.log(generatedCode)