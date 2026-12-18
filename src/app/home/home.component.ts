import { Component } from '@angular/core';
import { FxDirective } from '../shared/fx.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FxDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
   content = {
    intro_paragraph: 'This is my intro paragraph from the CMS.',
    about_me: 'I am a passionate web developer that enjoys turning ideas into clean, responsive, and visually appealing websites, focusing on simplicity, usability, and modern design.',
    my_work: 'I build web applications using Angular, PHP, MySQL, and modern CSS frameworks. My projects focus on performance, user experience, and creating smooth, functional systems for real users.',
    get_in_touch: 'Interested in collaborating or need help with a project? Feel free to message me anytime — I’m always open to work, ideas, and new opportunities.',
  };

  flipCards = [
    { front: 'About Me', back: 'About Me', icon: 'fa-user-astronaut', text: this.content.about_me, g1: '#7fffd4', g2: '#22d3ee' },
    { front: 'My Work', back: 'My Work', icon: 'fa-code', text: this.content.my_work, g1: '#34d399', g2: '#7fffd4' },
    { front: 'Get In Touch!', back: 'Get In Touch', icon: 'fa-envelope-open-text', text: this.content.get_in_touch, g1: '#5eead4', g2: '#00d9c0' }
  ];
  flipped = [false, false, false];

  // Hover flips on desktop; tap flips on touch screens
  tapFlip(i: number) {
    if (window.matchMedia('(hover: hover)').matches) return;
    this.flipped[i] = !this.flipped[i];
  }

  testimonials = [
    { text: '"Always love working with Jose! He is proactive in group works which makes every project better."', author: '- June Sarah' },
    { text: '"Jose is a talented developer with great problem-solving skills."', author: '- Anonymous' },
    { text: '"Great attention to detail and very efficient."', author: '- Anonymous II' }
  ];
  active = 0;

  go(i: number) {
    this.active = (i + this.testimonials.length) % this.testimonials.length;
  }

  next() {
    this.go(this.active + 1);
  }

  prev() {
    this.go(this.active - 1);
  }
}
