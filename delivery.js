//მიტანის საფასური უფასოა თუ შეკვეთa >= 100 GEL, 5 + 0.5*კილომეტრი;

// data.

const orderTotal = 35 ; // ლარი 
const distanceKm = 4; // კილომეტრი
const baseFee = 5;
const perKmFee = 0.5;
const isMember = false; // წევრია თუ არა
const freeDeliveryThreshold = 100; 

// calculation.
 
const isFreeDelivery = orderTotal >= freeDeliveryThreshold || isMember ;
const deliveryFee =  baseFee + distanceKm * perKmFee;

// decision.

let deliveryStatus;
let finalFee;

if (isFreeDelivery) {
    deliveryStatus = " უფასო მიტანა ";
    finalFee = 0 ;
}   else {
    deliveryStatus = "ფასიანი მიტანა";
    finalFee = deliveryFee;
}

//result
const memberText = isMember ? "კი" : "არა";
console.log(
    `შეკვეთა: ${orderTotal} GEL, მანძილი: ${distanceKm} კმ, წევრი: ${memberText} -> ${deliveryStatus} (${finalFee})`);

