//-------------------- Product class-------------------
class Product{
    constructor(productId,name,price){

        this.productId=productId;
        this.name=name;
        this.price=price;
    }
    // ---------------------- display method-----------------
    displayProduct(){
        console.log(`ProductID: ${this.productId}\n Product Name: ${this.name}\n Product Price: ${this.price}`);
 }
 // ------------------------- applydiscount-----------------------
 applyDiscount(percent){

return this.price*percent;
 }

}

//----------------- electtronicproduct class extends product class--------------
class ElectronicProducts extends Product{

constructor(productId,name,price,warrantyPeriod)
{
    super(productId,name,price);
    this.warrantyPeriod=warrantyPeriod;
}

//----------------------------------- override displayproduct----------------------
displayProduct(){
            console.log(`ProductID: ${this.productId}\n Product Name: ${this.name}\n Product Price: ${this.price}\n Warranty time: ${this.warrantyPeriod}`);

}
}

//------------------------------------ Clothing Product extends Product--------------------------

class ClothingProduct extends Product{

    constructor(productId,name,price,size,material){
        super(productId,name,price);
        this.size=size;
        this.material=material;

    }
}
//---------------------- Customer class----------------------

class Customer{
constructor(name,email){
    this.name=name;
    this.email=email;
}
//----------------------displaymethod------------------------
displayCostumer(){
    console.log(`Costumer Name: ${this.name}\n Costumer email: ${this.email}`);
}
}


//------------- Class Premium Customer extends Customer----------------------------

class PremiumCustomer extends Customer{
    constructor(name,email,membershiplevel){
        super(name,email);
        this.membershiplevel=membershiplevel;

    }
    displayCostumer(){
    console.log(`Costumer Name: ${this.name}\n Costumer email: ${this.email}\n Constumer Membershiplevel: ${this.membershiplevel}`);
}
}


//----------------------------- Order class--------------------
class Order{
constructor(orderId,productlist){
    this.orderId=orderId;
    this.productlist=productlist;

}

//------------------------------------- method to add product-------------
addProduct(product){
    this.productlist.push(product);
}

//-------------------------- method to find total amount-----------------
getTotalamount(){

    return this.productlist.reduce((a,s)=>a+s.price,0);// a= accumulator which holds the current value 0 is the value which we gave to accumulator at start s=stores all the data one by one
}
}

//---------------------------- Class Inventory---------------
class Inventory{
    constructor(productlist){
        this.productlist=productlist;

    }
    addtoInventory(product){
    this.productlist.push(product);
}
listInventory(){
    this.productlist.forEach(e => {
        console.log(`Product ID: ${e.productId} Product Name: ${e.name} Product Price: ${e.price}`);
    });
}

}

//--------------------- Class Cart----------------------------
class Cart{

    constructor(){
        this.productlist=[];
    }
    addItem(product){
            this.productlist.push(product);

    }

    removeItem(productId){
        this.productlist=this.productlist.filter((p)=> productId !==p.productId );
    }
}

//---------------------- class Payment-------------

class Payment{
    constructor(amount){
        this.amount=amount;
    }
 
    processPayment(){
        return this.amount;
    }
}

//------------------ class CashPayment extends Payment-----------

class CashPayment extends Payment{

    constructor(amount){
        super(amount);
    }
    processPayment(){
     console.log(`Payment is done by Cash and Amount is: ${this.amount}`);
    }   

}

//--------------------- class CardPayment extends Payment------
class CardPayment extends Payment{

    constructor(amount){
        super(amount);
    }
    processPayment(){
        console.log(`Payment is done by card Amount paid: ${this.amount}`);
    }
}


class RetailStore {
    constructor(){
        this.productlist=[];
        this.customerlist=[];
        this.orderlist=[];
    }
    addProduct(product){
                    this.productlist.push(product);
 }
    addCustomer(customer){
                    this.customerlist.push(customer);

    }
    addOrder(order){
                    this.orderlist.push(order);

    }
}

//---------------------- product assignment----------------
const p1 =new Product(101,'Perfume',480);
const p2=new Product(102,'Shoes',1400);
const p3 =new Product(103,'Dryer',700);

const p4=new ElectronicProducts(104,'Trimmer',550,2+'years');
const p5=new ElectronicProducts(105,'Choclates',180,7 + 'days');
//p4.displayProduct();
//p5.displayProduct();
//-------------------- object creation---------------
const o1=new Order(101,[]);

//---------------------------- calling and assiging value to method add product-----------------
o1.addProduct(p1);
o1.addProduct(p2);
o1.addProduct(p3);

//------------------------------- geting total amount ------------
let b=o1.getTotalamount();
//console.log(b);


//------------------ object for inventory class
const i1=new Inventory([]);
i1.addtoInventory(p1);
i1.addtoInventory(p2);
i1.addtoInventory(p3);
//console.log(i1.productlist);

//method calling to see all invetorylist
//i1.listInventory();

//Object creation for Premium Customer class
const pc=new PremiumCustomer('Abhay','abhay@email.com','Premium');
const pc1=new PremiumCustomer('Gautam','gautma@email.com','Gold');
const pc2=new PremiumCustomer('Harsh','harsh@email.com','Diamond');

//pc.displayCostumer();
//pc1.displayCostumer();
//pc2.displayCostumer();



// object for class Cart with add item and remove item 
const c1=new Cart();
c1.addItem(p1);
c1.addItem(p2);
c1.addItem(p3);
//console.log(c1.productlist);

c1.removeItem(101);
//console.log(c1.productlist);


//object for class payment ,cashpayment and card payment and methods working
const cl = new Payment(10000);
//console.log(cl.processPayment());

const ca = new CashPayment(7000);
//ca.processPayment();

const cr = new CardPayment(3000);
//cr.processPayment();

const rt = new RetailStore();
rt.addProduct(p1);
console.log(rt.productlist);


//console.log(o1.productlist);

/*
obj.displayProduct();

let a=obj.applyDiscount(0.9);
console.log(`Price after 10% discount :- ${a}`);

const obj1=new Customer('Abhay','abhay@gmail.com');
obj1.displayCostumer();*/
