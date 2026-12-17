# SmartLearn

A responsive online learning website built with Next.js App Router, React, JavaScript,
Tailwind CSS and Lucide icons. Course and instructor content uses static sample data.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Pages
- `/` Homepage, featured courses, categories, benefits and learner testimonials
- `/courses` Searchable course catalogue with category, level, price and sorting filters
- `/courses/[id]` Course overview, outcomes, curriculum, instructor and sample reviews
- `/categories` Learning category directory
- `/instructors` Searchable instructor directory
- `/about` About SmartLearn, mission, vision and values
- `/contact` Contact details and a Web3Forms contact form

## Notes
Course and instructor sample data lives in `src/data/courses.js`. There is no database,
authentication, enrollment, or payment processing. The contact form submits to
Web3Forms from the browser using the access key in `src/components/ContactForm.js`.
Confirm that the key is active and that `keoser282@gmail.com` is its configured recipient.
