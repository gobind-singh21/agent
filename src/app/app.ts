import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { HeroSection } from './hero-section/hero-section';
import { TopSellingPlansComponent } from './top-selling-plans/top-selling-plans';
import { PromoBanner } from './promo-banner/promo-banner';
import { PlanFinder } from './plan-finder/plan-finder';
import { ChatbotComponent } from './chatbot/chatbot';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ChatbotComponent, Header, HeroSection, TopSellingPlansComponent, PromoBanner, PlanFinder],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('front-end');
}
