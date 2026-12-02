let number = 0;
const pretPeCeasca = 25;
const minim = 0;
const maxim = 10;
const pragReducere = 5;
const btnMinus = document.getElementById("btn-minus");
const btnPlus = document.getElementById("btn-plus");
const btnReset = document.getElementById("btn-reset");
const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");
const msgDiscountEl = document.getElementById("msg-discount");
const msgMaxEl = document.getElementById("msg-max");
function actualiazareaAll()
{
    countEl.textContent = number;
    let total = number * pretPeCeasca;
    if (number >= pragReducere)
    {
        total = total * 0.9;
        msgDiscountEl.style.display = "block";
    }
    else
    {
        msgDiscountEl.style.display = "none";
    }
    totalEl.textContent = total;
    if (number <= minim) 
    {
    btnMinus.classList.add("btn-gri");
    } 
    else 
    {
    btnMinus.classList.remove("btn-gri");
    }
    if (number >= maxim) 
    {
    btnPlus.classList.add("btn-gri");
    msgMaxEl.style.display = "block";
    } 
    else
    {
    btnPlus.classList.remove("btn-gri");
    msgMaxEl.style.display = "none";
    }
}

function Ceascaplus()
{
    if (number < maxim)
    {
        number = number + 1;
        actualiazareaAll();
    }
}

function Ceascaminus()
{
    if (number > minim)
    {
        number = number - 1;
        actualiazareaAll();
    }
}

function resetCom()
{
    number = minim;
    actualiazareaAll();
}

btnPlus.addEventListener("click", Ceascaplus);
btnMinus.addEventListener("click", Ceascaminus);
btnReset.addEventListener("click", resetCom);

actualiazareaAll();