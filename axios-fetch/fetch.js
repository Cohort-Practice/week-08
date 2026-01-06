// function main() {
//     fetch("/url here").then(async (response) => {
//         const json = await response.json();
//         console.log(json);
//     })
// } main();

// anyone ( the lower one is the most preffered )

async function main() {
    const response = await fetch("/url here");
    const json = await response.json();
    console.log(json);
} main();



// Post Request Example
async function main() {
    const response = await fetch("/url here",{
        method: "POST",
    });
    const json = await response.json();
    console.log(json);
} main();


