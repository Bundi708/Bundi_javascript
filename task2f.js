// give name ['Duncan', 'Grace', Brian', 'Mercy', ].Write a looop that checks if brian 
//  if found :print found

let names= ["Duncan", "Grace", "Brian", "Mercy"];
let found = false;
for (let name = 0; names.length; name++){
    if (names[name] === "Brian"){
        console.log(`Found at index ${name}`)
        found = true;
        break
    }
}

if (!found){
    console.log("Not Found")
}