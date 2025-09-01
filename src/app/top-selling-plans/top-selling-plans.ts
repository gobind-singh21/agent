import { Component } from '@angular/core';

@Component({
  selector: 'app-top-selling-plans',
  templateUrl: './top-selling-plans.html',
  styleUrls: ['./top-selling-plans.css']
})
export class TopSellingPlansComponent {
  sellingPlans = [
    { name: 'HDFC Life Click 2 Protect Supreme', description: 'Term Plan' },
    { name: 'HDFC Life Click 2 Achieve', description: 'Saving Plan' },
    { name: 'HDFC Life Click 2 Retire', description: 'Retirement Plan' },
    { name: 'HDFC Life Click 2 Invest', description: 'ULIP Plan' }
  ];
}
