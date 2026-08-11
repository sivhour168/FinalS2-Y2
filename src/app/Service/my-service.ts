// import { Injectable, signal } from '@angular/core';
// declare var axios: any;
// declare var $: any;

// @Injectable({
//   providedIn: 'root',
// })
// export class MyService {
 
//   constructor(){ 
//     let vm=this;
// let urlapi = "https://jsonplaceholder.typicode.com/posts";  
//    $.LoadingOverlay("show");
//      axios
//   .get(urlapi)
//   .then((response: any) => {
//   console.log(response.data);

//   this.products = response.data.slice(0, 9).map((post: any) => ({
//     id: post.id,
//     name: post.title,
//     description: post.body,
//     image: `https://picsum.photos/600/400?random=${post.id}`,
//     price: Math.floor(Math.random() * 900) + 100
//   }));

//   console.log(this.products);
// })
//   .catch((error:any) => {
//     console.error(error);
//   })
//   .finally(() => {
//          $.LoadingOverlay("hide");
//     console.log("Request completed");
   
//   });
    

 
// }
//  products:any[]=[];
//  getProduct(){
//     return this.products;
//   }
// }


import { Injectable, signal } from '@angular/core';
declare var axios: any;
declare var $: any;

@Injectable({
  providedIn: 'root',
})
export class MyService {

 products = signal<any[]>([]);

constructor() {

  let urlapi = "https://localhost:7014/api/product";

  $.LoadingOverlay("show");

  axios.get(urlapi)
    .then((response: any) => {

      this.products.set(response.data);

    })
    .catch((error: any) => {

      console.error("Error loading products:", error);

    })
    .finally(() => {

      $.LoadingOverlay("hide");

    });
}

getProduct() {
  return this.products();
}}
