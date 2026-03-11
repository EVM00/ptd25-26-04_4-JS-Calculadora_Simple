function proceder(operacio){
    let val0 = document.getElementById("num0").value;
    let val1 = document.getElementById("num1").value;


    switch (operacio) {
        case 0:
            let suma_res = parseFloat(val0) + parseFloat(val1);
            document.getElementById("output0").innerHTML = suma_res;
            break;
        case 1:
            let resta_res = parseFloat(val0) - parseFloat(val1);
            document.getElementById("output0").innerHTML = resta_res;
            break;
        case 2:
            let multi_res = parseFloat(val0) * parseFloat(val1);
            document.getElementById("output0").innerHTML = multi_res;
            break;
        case 3:
            let div_res = parseFloat(val0) / parseFloat(val1);
            document.getElementById("output0").innerHTML = div_res;
            break;
        default:
            document.getElementById("output0").innerHTML = "I don't know what the hell went wrong (╥_╥)";
            break;
    }
}