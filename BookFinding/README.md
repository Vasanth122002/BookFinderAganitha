# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

1. ## Clone the Repository:
   git clone https://github.com/Vasanth122002/BookFinderAganitha.git
2. ## Create Project
   Go to the desired folder and open terminal or VsCode terminal then type the following command to create react project
   npm create vite@latest my-react-project -- --template react
   Now, navigate to your my-react-project using following command
   cd my-react-project
3. ## Install Dependencies:
   npm install lucide-react
4. ## Run the Application:
   npm run dev

## Open Library Book Finder

This is a React application designed to search for and display book records using the Open Library Search API. It features dynamic search functionality, real-time fetching, and a clean, paginated results display, all styled with custom CSS.

## Features

This application includes several key features to provide a smooth search experience:

## Dynamic Search:

Users can search for books using a query refined by three types: General Query (q), Title Only, or Author Only.

## Initial Load:

The application uses the useEffect hook to automatically perform an initial search (defaulting to "programming" books) when the component first mounts.

## API Integration:

Fetches data directly from the Open Library Search API and uses the Covers API to display real book covers.

## Pagination:

Results are organized into pages of 10 books each, with dynamic buttons for navigation.

## Custom Styling:

All layout and aesthetics are handled using well-organized standard CSS, ensuring a responsive and clean design without external frameworks.

## Feedback:

Provides clear loading states and error messages during the API request process.

## Core Technology

## Frontend:

React (functional components, useState, useEffect)

## Styling:

Standard CSS

## API:

Open Library Search API

## working flow files

App.js -> Searching.jsx -> Pagination.jsx -> Card.jsx

## Search and Filtering

## Enter Query:

Type your book or author name into the search box.

## Select Type:

Choose the desired filter from the dropdown (General, Title Only, or Author Only).

## Execute Search:

Click the "Search" button to fetch new results.

## Pagination and Navigation

Use the Previous and Next buttons or click directly on the numbered page buttons to navigate through the result set.

The application automatically scrolls to the top when a new page is selected for a better user experience.

## traffic or request flowing through the application

App.jsx file responsible for displaying the header and main content. Main constent is inherited from the searching.jsx file. searching.jsx file responsible for searching and stores the results. this searching file inherites pagination.jsx and ApiURL.js files. pagination is responsible for showing the content depends on the current page and the ApiURL is to create a url to fetch the results from the Open Library Search API. the pagination inherites the card.jsx which is to display the each book preview and if the user clicks the view details of the book then new window will open to check the specific book details. and finally i used Env.js file for global or environmental variables. i used clean structure, provided meaning full name for function and the variables, added apprpriate comments, single responsibility principle, debouncing logic, pagination logic, reusable components for this projects.
