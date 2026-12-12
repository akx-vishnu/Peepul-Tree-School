# Peepul Tree School Website

Website for Peepul Tree School built with React, Vite, and plain CSS (Tailwind base reset). Integrated with Google Sheets for admissions inquiries and Google Maps for location, offering a seamless user experience for parents.

## Features

*   **Responsive Design:** Phone layout with a Call / WhatsApp / Directions bar.
*   **Instagram:** Posts and reels are embedded from `instagramPosts` in `src/data/schoolData.js`; add one line per new post.
*   **Programs:** Tabbed view per age group; "Enquire" pre-selects the program in the form.
*   **Contact Form:** Opens WhatsApp with a pre-filled message.
*   **Google Map:** Embedded location map.
*   **SEO:** Comprehensive optimization including JSON-LD structured data, dynamic meta tags, and automated sitemap generation.

## SEO Features

*   **Advanced Meta Tags:** Dynamic Title, Description, and Open Graph tags managed component-wise.
*   **Structured Data:** JSON-LD schema for School, LocalBusiness, FAQ, and Breadcrumbs.
*   **Sitemap & Robots:** Automatically generated on build.
*   **Performance:** Resource hints, lazy loading, and CLS optimization.

## Tech Stack

*   React
*   Vite
*   Tailwind CSS
*   Lucide React (Icons)
*   React Helmet Async (SEO)

## Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/akx-vishnu/Peepul-Tree-School.git
    cd Peepul-Tree-School
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Build for production:**
    ```bash
    npm run build
    ```

## Configuration

*   **WhatsApp Integration:** Ensure the school phone number in `src/data/schoolData.js` is correct. Ideally, use a format like `+91 94007 42440`.
*   **Content:** Most content is centralized in `src/data/schoolData.js` for easy updates.

## License

MIT
