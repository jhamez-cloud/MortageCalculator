let principal = document.getElementById("amount-input");
let term = document.getElementById("term-input");
let rate = document.getElementById("rate-input");
let repayment;
let interest;
let mortgage = 0;
let interestOnly = 0;
let accumulated_Amount = 0;
let show_Amount = accumulated_Amount;
let clickCount = 0;
const radio = document.querySelectorAll("input[name='radio-group']");
const radio_arr = [...radio];
const results_div = document.querySelector(".results");
const p_4 = document.createElement("p");
const p_2 = document.createElement("p");

/* ------------------------------------------------------------------------------------------------------- */

function getData(){
    if(radio_arr[0].checked === true){
        repayment = 1;
    }else if(radio_arr[1].checked === true){
        interest = 1;
    }else{alert("Please select mortage type");}
}

function mortgage_calc(){
    const monthlyRate = rate.value / 100 / 12;
    const totalPayments = term.value * 12;
    if (monthlyRate === 0) {
        mortgage = Math.floor(principal.value / totalPayments);
    } else {
        mortgage = Math.floor((principal.value * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1));
    }
    accumulated_Amount = mortgage * totalPayments;
    return;
}

function interestCalc(){
    const monthlyRate = rate.value / 100 / 12;
    interestOnly = Math.floor(principal.value * monthlyRate);
    accumulated_Amount = interestOnly * term.value * 12;
    return;
}

/* -------------------------------------------------------------------------------------------------------------- */

function normalState(){
    const empty_p_1 = document.createElement("p");
        empty_p_1.setAttribute("class","empty-results");
        empty_p_1.textContent = "Results Shown Here";

    const empty_p_2 = document.createElement("p");
        empty_p_2.setAttribute("class","instruction");
        empty_p_2.textContent = "Complete the form and click \"Calculate Repayments\" to see what your monthly repayments would be.";

    const empty_img = document.createElement("img");
        empty_img.src = "illustration-empty.svg";
        empty_img.alt = "empty state illustration";
        empty_img.className = "non-active-img";

    //appending start here...
        results_div.appendChild(empty_img);
        results_div.appendChild(empty_p_1);
        results_div.appendChild(empty_p_2);
}

/* ----------------------------------------------------------------------------------------------------------------- */

function activeState(){
    const nonActiveImg = document.querySelector(".non-active-img");
    const emptyResults = document.querySelector(".empty-results");
    const instruction = document.querySelector(".instruction");
    const loadingContainer = document.querySelector(".loading-container");
    
    if(nonActiveImg) nonActiveImg.style.display = 'none';
    if(emptyResults) emptyResults.style.display = 'none';
    if(instruction) instruction.style.display = 'none';
    if(loadingContainer) loadingContainer.style.display = 'none';

    results_div.classList.add('results-page');
    
    // Info section
    const results_info = document.createElement("div");
    results_info.setAttribute('class','results-info results-page-divs');

    const info_heading = document.createElement("p");
    info_heading.setAttribute("class","results-info-heading");
    info_heading.textContent = "Your Results"

    const info_subheading = document.createElement("p");
    info_subheading.setAttribute("class","results-subheading");
    info_subheading.textContent = "Based on your input, here's your detailed repayment breakdown. Adjust the form anytime to recalculate.";

    results_info.appendChild(info_heading);
    results_info.appendChild(info_subheading);
    results_div.appendChild(results_info);

    // Results calculation box
    const calculated_div = document.createElement("div");
    calculated_div.classList.add("calculated-results");

    // Monthly repayment row
    const row_1 = document.createElement("div");
    row_1.classList.add("results-row");

    const label_1 = document.createElement("p");
    label_1.setAttribute("class","repayment-label");
    label_1.textContent = (repayment === 1) ? "Monthly Repayment" : "Monthly Interest Payment";

    p_2.setAttribute("class","amount-to-pay");
    p_2.innerHTML = (repayment === 1) ? 
        `<span>£</span><span>${mortgage.toLocaleString()}</span>` : 
        `<span>£</span><span>${interestOnly.toLocaleString()}</span>`;

    row_1.appendChild(label_1);
    row_1.appendChild(p_2);
    calculated_div.appendChild(row_1);

    // Divider
    const divider = document.createElement("hr");
    divider.classList.add('results-divider');
    calculated_div.appendChild(divider);

    // Total amount row
    const row_2 = document.createElement("div");
    row_2.classList.add("results-row");

    const label_2 = document.createElement("p");
    label_2.setAttribute("class","repayment-label");
    label_2.textContent = (repayment === 1) ? "Total Amount Payable" : "Total Interest Payable";

    p_4.setAttribute("class","amount-to-pay");
    p_4.innerHTML = `<span>£</span><span>${accumulated_Amount.toLocaleString()}</span>`;

    row_2.appendChild(label_2);
    row_2.appendChild(p_4);
    calculated_div.appendChild(row_2);

    results_div.appendChild(calculated_div);
}




function loadingScreen(){
    const nonActiveImg = document.querySelector(".non-active-img");
    const emptyResults = document.querySelector(".empty-results");
    const instruction = document.querySelector(".instruction");
    
    if(nonActiveImg) nonActiveImg.style.display = 'none';
    if(emptyResults) emptyResults.style.display = 'none';
    if(instruction) instruction.style.display = 'none';

    const loading_container = document.createElement("div");
    loading_container.setAttribute("class","loading-container");
    
    const loader = document.createElement("div");
    loader.setAttribute("class","loading");
    
    const loading_text = document.createElement("p");
    loading_text.setAttribute("class","loading-text");
    loading_text.textContent = "CALCULATING...";

    loading_container.appendChild(loader);
    loading_container.appendChild(loading_text);
    results_div.appendChild(loading_container);
    
    setTimeout(()=>{
        activeState();
    }, 3000);
}




function switch_State(color,display,height)
{
    const red_p = document.querySelectorAll(".required");
    const red_p_arr = [...red_p];

    for(let cur of red_p_arr)
        {
        cur.style.display = display;
        } 
    
    
        document.getElementById("amount-div").style.borderColor = color;
        document.getElementById("currency").style.backgroundColor = color;
        document.getElementById("amount-input").style.borderColor = color;
        document.getElementById("rate-input").style.borderColor = color;
        document.getElementById("term-input").style.borderColor = color;
        document.getElementById("percentage").style.backgroundColor = color;
        document.getElementById("years").style.backgroundColor = color;
    
        document.getElementById("headings").style.height = height;
}



document.getElementById("startApp").addEventListener("click",()=>{
    getData();

    if(principal.value === "" || rate.value === "" || term.value === "")
        {
            switch_State(`hsl(4, 69%, 50%)`,`block`,`35px`);
            return;
        }
    else
        { 
            switch_State(`hsl(202, 86%, 94%)`,`none`,`60px`);
        }

    // Reset results div to avoid duplicate elements
    results_div.innerHTML = '';
    
    if(repayment === 1)
        {
            loadingScreen();
            mortgage_calc();
            p_2.innerHTML = `<span>£</span><span>${mortgage.toLocaleString()}</span>`;
            p_4.innerHTML = `<span>£</span><span>${accumulated_Amount.toLocaleString()}</span>`;
        }
    else if(interest === 1)
        {
            loadingScreen();
            interestCalc();
            p_2.innerHTML = `<span>£</span><span>${interestOnly.toLocaleString()}</span>`;
            p_4.innerHTML = `<span>£</span><span>${accumulated_Amount.toLocaleString()}</span>`;
        }
})

document.getElementById("clear").addEventListener("click",()=>{
    principal.value = "";
    term.value = "";
    rate.value = "";
    radio_arr[0].checked = false;
    radio_arr[1].checked = false;
    repayment = null;
    interest = null;
    mortgage = 0;
    interestOnly = 0;
    accumulated_Amount = 0;
    clickCount = 0;
    
    // Reset results div
    results_div.innerHTML = '';
    normalState();
    results_div.classList.remove('results-page');
    
    // Reset error styling
    switch_State(`hsl(202, 86%, 94%)`,`none`,`60px`);
})