import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TokhrPipe } from '../pipe/tokhr-pipe';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterLink, TokhrPipe],
  templateUrl: './product.html'
})
export class Product implements OnInit {

  private route: ActivatedRoute = inject(ActivatedRoute);

  pro_id: string | null = '';
  name: string | null = '';
  description: string | null = '';
price: number = 0;
  image: string | null = '';
  stock: string | null = '';

  ngOnInit(): void {

    // ID from /product/2
    this.pro_id = this.route.snapshot.paramMap.get('id');

    // Data from ?name=Book&description=string...
    this.name = this.route.snapshot.queryParamMap.get('name');

    this.description =
      this.route.snapshot.queryParamMap.get('description');

this.price = Number(
  this.route.snapshot.queryParamMap.get('price')
);
    this.image =
      this.route.snapshot.queryParamMap.get('image');

    this.stock =
      this.route.snapshot.queryParamMap.get('stock');

    // Check data
    console.log("ID:", this.pro_id);
    console.log("Name:", this.name);
    console.log("Description:", this.description);
    console.log("Price:", this.price);
    console.log("Image:", this.image);
    console.log("Stock:", this.stock);
  }
}