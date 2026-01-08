function Rectangle(width, length) {
    this.width = width;
    this.length = length;

    this.getArea = function () {
        return this.width * this.length;
    }

    this.getPerimeter = function () {
        return (this.width + this.length) * 2;
    }
}
function tinh() {
    let width=document.getElementById("width").value;
    let length=document.getElementById("length").value;
    var ChuNhat = new Rectangle(width,length);

    document.getElementById("dientich").innerHTML=ChuNhat.getArea();
    document.getElementById("chuvi").innerHTML=ChuNhat.getPerimeter();

}






