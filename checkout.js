let step = 0;
let steps = document.querySelectorAll(".step");
let indicators = document.querySelectorAll(".steps span");

function show(){
  steps.forEach((s,i)=>{
    s.classList.toggle("active", i===step);
    indicators[i].classList.toggle("active", i===step);
  });
}

function next(){
  if(validate()){
    step++;
    show();
  }
}

function prev(){
  step--;
  show();
}

function validate(){
  let inputs = steps[step].querySelectorAll("input");
  for(let input of inputs){
    if(!input.checkValidity()){
      input.reportValidity();
      return false;
    }
  }
  return true;
}

// PAYSTACK
function payNow(){
  let email = document.getElementById("email").value;
  let amount = JSON.parse(localStorage.getItem("cart"))
    .reduce((acc,item)=> acc + item.price*item.qty,0);

  let handler = PaystackPop.setup({
    key: "YOUR_PUBLIC_KEY",
    email: email,
    amount: amount * 100,
    currency: "NGN",

    callback: function(response){
      let ref = response.reference;

      // SAVE ORDER
      localStorage.setItem("orderRef", ref);

      // WHATSAPP MESSAGE
      let phone = document.getElementById("phone").value;
      let msg = `Hello Crest! I just placed an order. Ref: ${ref}`;
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);

      // REDIRECT
      window.location.href = "success.html";
    },

    onClose: function(){
      alert("Payment cancelled");
    }
  });

  handler.openIframe();
}