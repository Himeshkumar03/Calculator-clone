console.log("javascript is connected")


    var display = document.getElementById("mainpart")

    function append(value){

        display.value += value

    }

    function clearall(){

        display.value =""
    }

    function deleteall(){

        display.value = display.value.slice(0,-1);
    }

    function solution(){

        display.value = eval(display.value)
    }