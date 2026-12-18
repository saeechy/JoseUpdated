import { Component } from '@angular/core';
import { FxDirective } from '../shared/fx.directive';

@Component({
  selector: 'app-about-me',
  standalone: true,
  imports: [FxDirective],
  templateUrl: './about-me.component.html',
  styleUrl: './about-me.component.css'
})
export class AboutMeComponent {
  softSkills = ['Adaptability', 'Creative', 'Problem Solving', 'Patient', 'Responsible', 'Teamwork'];

  // Doubled so each marquee row is wide enough to loop seamlessly
  marqueeA = [...this.softSkills, ...this.softSkills];
  marqueeB = [...[...this.softSkills].reverse(), ...[...this.softSkills].reverse()];
  loopGroups = [1, 2];

  techGroups = [
    { label: 'Languages', icon: 'fa-code', items: ['HTML', 'CSS', 'JavaScript'] },
    { label: 'Frameworks', icon: 'fa-layer-group', items: ['Vue', 'React', 'Node', 'Angular', 'Bootstrap', 'Express'] },
    { label: 'Tools', icon: 'fa-screwdriver-wrench', items: ['Github', 'VSC', 'Netlify', 'Wordpress', 'Stackblitz'] },
    { label: 'Databases', icon: 'fa-database', items: ['MongoDB', 'MySQL'] },
    { label: 'Testing Tool', icon: 'fa-vial', items: ['Postman'] }
  ];

  certifications = [
    { title: 'Responsive Web Design', url: 'https://www.freecodecamp.org/certification/joeyyboi/responsive-web-design' },
    { title: 'JS Algorithm and Data Structures', url: 'https://www.freecodecamp.org/certification/joeyyboi/javascript-algorithms-and-data-structures' },
    { title: 'SEO - 1', url: 'https://app.hubspot.com/academy/achievements/gcfsjsly/en/1/jose-reyes/seo' }
  ];

  experience = [
    { title: 'Web Development Intern', desc: 'Assisted in building and updating company websites using PHP, MySQL, and modern UI tools.' },
    { title: 'Library Management System', desc: 'Designed a system to enhance book cataloging and lending processes.' },
    { title: 'Suburbia North (Group)', desc: 'Developed a website for this subdivision.' }
  ];

  majorProjects = [
    { title: 'Tokyo Table', desc: 'MEVN stack-based restaurant web app with homepage design, menu search, and CRUD functionality.' },
    { title: 'Library Management System', desc: 'Designed a system to enhance book cataloging and lending processes.' },
    { title: 'Suburbia North (Group)', desc: 'Developed a website for this subdivision.' }
  ];
}
