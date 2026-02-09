const e = 2.7183;
function rateOfGrowth() {
    let r = 8.4611 * 10 ** -5;
    let populus = parseFloat(document.getElementById("population").value);
    let time = parseFloat(document.getElementById("time").value);
    let rate = populus * e ** (r * time);
    let result = `The rate of growth is ${rate}`;

    document.getElementById('result').innerText = result;
     
}

  