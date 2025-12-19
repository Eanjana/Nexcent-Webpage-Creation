import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

//importing components
import { Navbar } from './components/molecules/navbar/navbar';
import { HeroHome } from './components/organisms/hero-home/hero-home';
import { ClientSection } from './components/organisms/client-section/client-section';
import { CommunitySection } from './components/organisms/community-section/community-section';
import { UnlockSection } from './components/organisms/unlock-section/unlock-section';
import { AchievementsSection } from "./components/organisms/achievements-section/achievements-section";
import { CalenderSection } from "./components/organisms/calender-section/calender-section";
import { CustomersSection } from "./components/organisms/customers-section/customers-section";
import { CommunityUpdatesSection } from "./components/organisms/community-updates-section/community-updates-section";
import { DemoSection } from "./components/organisms/demo-section/demo-section";
import { Footer } from "./components/organisms/footer/footer";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, HeroHome, ClientSection, CommunitySection, UnlockSection, AchievementsSection, CalenderSection, CustomersSection, CommunityUpdatesSection, DemoSection, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('nexcent');
}
