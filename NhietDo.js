function Temperature(celsius) {
    this.celsius = celsius;

    this.getdoF = function () {
        return this.celsius * 9 / 5 + 32;
    }
    this.getdoK = function () {
        return this.celsius + 273.15;
    }
}
function tinh() {
    let celsius =+ document.getElementById("celsius").value;
    var Nhietdo = new Temperature(celsius);

document.getElementById("result").innerHTML=
    `Độ F = ${Nhietdo.getdoF()}
    Độ K = ${Nhietdo.getdoK()}`;
}
