let textValue = document.getElementById('inp');

function btnclick(a)
{

    if (textValue.value == 0) {
        textValue.value = "";
    }
    textValue.value += a;
}

function btnclear()
{
    
    textValue.value = "";
    textValue.style.borderColor = "black";
    textValue.style.color = "black";
}

function answer()
{
    
    try {
        textValue.value = eval(textValue.value);
        textValue.style.color = "red";
    } catch (error) {
        textValue.value = "Error";
        textValue.style.borderColor = "red";
        textValue.style.color = "red";
    }
}

function backspace()
{

    textValue.value = textValue.value.slice(0 , -1);
}
