## შეცდომა: 

C:\Users\User\Desktop\10x-js\hw-5-delivery\delivery.js:14
const isFreeDelivery = orderTotal >= freeDeliveryThreshold || isMember ;
                                                              
```text
ReferenceError: isMember is not defined
    at Object.<anonymous> (C:\Users\User\Desktop\10x-js\hw-5-delivery\delivery.js:14:63)
    at Module._compile (node:internal/modules/cjs/loader:1968:14)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:173:5)
    at node:internal/main/run_main_module:33:47

## გასწორება: ცვლადის სახელში ასო აკლდა.

```text 
Node.js v26.14.0
PS C:\Users\User\Desktop\10x-js\hw-5-delivery> 

PS C:\Users\User\Desktop\10x-js\hw-5-delivery> node delivery.js
შეკვეთა: 120 GEL, მანძილი: 3 კმ, წევრი: კი ->  უფასო მიტანა  (0)

PS C:\Users\User\Desktop\10x-js\hw-5-delivery> node delivery.js
შეკვეთა: 40 GEL, მანძილი: 6 კმ, წევრი: კი ->  უფასო მიტანა  (0)

PS C:\Users\User\Desktop\10x-js\hw-5-delivery> node delivery.js
შეკვეთა: 150 GEL, მანძილი: 10 კმ, წევრი: არა ->  უფასო მიტანა  (0)

PS C:\Users\User\Desktop\10x-js\hw-5-delivery> node delivery.js
შეკვეთა: 35 GEL, მანძილი: 4 კმ, წევრი: არა -> ფასიანი მიტანა (7)

PS C:\Users\User\Desktop\10x-js\hw-5-delivery> 

C:\Users\User\Desktop\10x-js\hw-5-delivery\delivery.js:14
const isFreeDelivery = orderTotal >= freeDeliveryThreshold || isMember ;
                                                              ^

