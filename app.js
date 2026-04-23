async function randomdish() {
    let data = await fetch('https://foodish-api.com/api/');
    let dish = await data.json();
    let finaldish = dish.image;

    document.getElementById("dish").src = finaldish;
}