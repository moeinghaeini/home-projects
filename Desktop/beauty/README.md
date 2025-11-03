# Beautiful Static Website

A stunning, modern static website built with React and Bootstrap. This project features a beautiful, responsive design with smooth animations and a professional layout.

## Features

- 🎨 Modern, beautiful UI design
- 📱 Fully responsive (mobile-first approach)
- ⚡ Fast loading times with Vite
- 🎭 Smooth animations and transitions
- 🎯 Bootstrap 5 integration
- ⚛️ React 18 with functional components
- 🎨 Custom gradient designs
- 📧 Contact form
- 🖼️ Gallery showcase
- ✨ Interactive hover effects

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd beauty
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

To create a production build:
```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

To preview the production build:
```bash
npm run preview
```

## Project Structure

```
beauty/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── About.jsx
│   │   ├── Gallery.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Technologies Used

- **React** - UI library
- **Bootstrap 5** - CSS framework
- **React Bootstrap** - Bootstrap components for React
- **React Icons** - Icon library
- **Vite** - Build tool and dev server

## Customization

### Colors

You can customize the color scheme by modifying the CSS variables in `src/index.css`:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --accent-color: #ec4899;
  --dark-color: #1e293b;
  --light-color: #f8fafc;
}
```

### Content

Edit the component files in `src/components/` to customize:
- Hero section text
- Features list
- About section content
- Gallery items
- Contact information
- Footer links

## Features Sections

- **Hero**: Eye-catching landing section with gradient background
- **Features**: Grid of feature cards with icons
- **About**: About section with animated placeholder
- **Gallery**: Interactive image gallery with hover effects
- **Contact**: Contact form and information cards
- **Footer**: Footer with links and social media icons

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contributing

Contributions, issues, and feature requests are welcome!

---

Made with ❤️ using React and Bootstrap

