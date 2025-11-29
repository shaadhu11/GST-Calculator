$(document).ready(function(){
  $("#priceInput").on('input',function(){
    let value=$(this).val();
    $("#priceRange").val(value);
      $("#priceRangeDisplay").text(value);
    updateCalculations();
    updateRangeBackground($("#priceRange"));
  });
    $("#priceRange").on('input',function(){
    let value=$(this).val();
    $("#priceInput").val(value);
       $("#priceRangeDisplay").text(value);
    updateCalculations();
    updateRangeBackground($(this));
  });
  $("#gstInput").on('input',function(){
    let value=$(this).val();
    $("#gstRange").val(value);
       $("#gstRangeDisplay").text(value);
    updateCalculations();
    updateRangeBackground($("#gstRange"));
  });
    $("#gstRange").on('input',function(){
    let value=$(this).val();
    $("#gstInput").val(value);
     $("#gstRangeDisplay").text(value);
    updateCalculations();
    updateRangeBackground($(this));
  });
  function updateRangeBackground(slider) {
    const value = (slider.val() - slider.attr('min')) / (slider.attr('max') - slider.attr('min')) * 100;
    slider.css('background', `linear-gradient(to right, orange 0%, orange ${value}%, #ddd ${value}%, #ddd 100%)`);
  }
  function updateCalculations() {
    const netPrice = parseFloat($("#priceInput").val()) || 0;
    const gstRate = parseFloat($("#gstInput").val()) || 0;
    const taxAmount = (netPrice * gstRate) / 100;
    const cgst = taxAmount / 2;
    const igst = taxAmount / 2;
    const gross = netPrice + taxAmount;
    $("#grossPriceDisplay").text(`Rs ${gross.toFixed(2)}`);
    $("#cgstAmountDisplay").text(`Rs ${cgst.toFixed(2)}`);
    $("#igstAmountDisplay").text(`Rs ${igst.toFixed(2)}`);
    $("#totalTaxDisplay").text(`Rs ${taxAmount.toFixed(2)}`);
  }
  updateCalculations();
  updateRangeBackground($("#priceRange"));
  updateRangeBackground($("#gstRange"));
  $("#priceRangeDisplay").text(`Rs ${$("#priceRange").val()}`);
  $("#gstRangeDisplay").text(`Rs ${$("#gstRange").val()}`);
});




// const priceInput = document.getElementById('priceInput');
// const priceRange = document.getElementById('priceRange');
// const priceRangeDisplay = document.getElementById('priceRangeDisplay');
// const gstInput = document.getElementById('gstInput');
// const gstRange = document.getElementById('gstRange');
// const gstRangeDisplay = document.getElementById('gstRangeDisplay');
// const grossPriceDisplay = document.getElementById('grossPriceDisplay');
// const gstAmountDisplay = document.getElementById('gstAmountDisplay');
// const igstAmountDisplay = document.getElementById('igstAmountDisplay');
// const totalTaxDisplay = document.getElementById('totalTaxDisplay');
// function updateRangeBackground(input) {
//   const value = (input.value - input.min) / (input.max - input.min) * 100;
//   input.style.background = `linear-gradient(to right, orange 0%, orange ${value}%, #ddd ${value}%, #ddd 100%)`;
// }
// function updateCalculations() {
//   const netPrice = parseFloat(priceInput.value) || 0;
//   const gstRate = parseFloat(gstInput.value) || 0;
//   const taxAmount = (netPrice * gstRate) / 100;
//   const cgst = taxAmount / 2;
//   const igst = taxAmount / 2;
//   const gross = netPrice + taxAmount;
//   grossPriceDisplay.textContent = `Rs ${gross.toFixed(2)}`;
//   cgstAmountDisplay.textContent = `Rs ${cgst.toFixed(2)}`;
//   igstAmountDisplay.textContent = `Rs ${igst.toFixed(2)}`;
//   totalTaxDisplay.textContent = `Rs ${taxAmount.toFixed(2)}`;
// }
// priceInput.addEventListener('input', () => {
//   const value = parseInt(priceInput.value);
//   priceRange.value = value;
//   priceRangeDisplay.textContent = `Rs ${value}`;
//   updateRangeBackground(priceRange);
//   updateCalculations();
// });
// priceRange.addEventListener('input', () => {
//   priceInput.value = priceRange.value;
//   priceRangeDisplay.textContent = `Rs ${priceRange.value}`;
//   updateRangeBackground(priceRange); 
//   updateCalculations();
// });
// gstInput.addEventListener('input', () => {
//   const value = parseInt(gstInput.value);
//   gstRange.value = value;
//   gstRangeDisplay.textContent = `Rs ${value}`;
//   updateRangeBackground(gstRange); 
//   updateCalculations();
// });
// gstRange.addEventListener('input', () => {
//   gstInput.value = gstRange.value;
//   gstRangeDisplay.textContent = `Rs ${gstRange.value}`;
//   updateRangeBackground(gstRange); 
//   updateCalculations();
// });
// priceRangeDisplay.textContent = `Rs ${priceRange.value}`;
// gstRangeDisplay.textContent = `Rs ${gstRange.value}`;
// updateRangeBackground(priceRange);
// updateRangeBackground(gstRange);
// updateCalculations();



