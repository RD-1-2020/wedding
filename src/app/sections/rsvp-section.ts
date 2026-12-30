import { Component } from '@angular/core';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MotionReveal } from '../motion/motion-reveal';

@Component({
  selector: 'app-rsvp-section',
  imports: [MatCard, MatCardContent, MotionReveal],
  templateUrl: './rsvp-section.html',
})
export class RsvpSection {}
