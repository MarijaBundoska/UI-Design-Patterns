# Videoteka – Movie Shopping Application

## Task Description

The objective of this laboratory exercise is to develop an interactive web application for purchasing movies using HTML, CSS, JavaScript, jQuery, and jQuery UI.

The application simulates an online movie store where users can enter their personal information, browse movies by genre, search for specific titles, add movies to a shopping basket, and complete a purchase.

## Functional Requirements

### 1. Customer Information

The application includes a customer information form with the following fields:

- **Name** – required field.
- **Email** – required field.
- **Username** – required field.
- **Phone Number** – optional field.

The required fields must be completed before the purchase can be submitted.

### 2. Movie Search – Autocomplete

An Autocomplete component is implemented to allow users to search for movies by entering their titles.

The available movies are organized into three genres:

- **Drama**
  - Кум
  - Форест Гамп
  - Добрият Вил Хантинг
  - Бегство од Шошенк

- **Science Fiction**
  - Матрикс
  - Почеток
  - Интерстелар

- **Comedy**
  - Маска
  - Сам дома
  - Ден на мрмотот

The genre names are displayed in bold to visually distinguish the categories from individual movie titles.

When a movie is selected from the Autocomplete suggestions, the corresponding movie is highlighted in the Available Films list.

### 3. Available Films

The Available Films section displays the movies that can be added to the shopping basket.

Users can select one or more movies from the list and use the appropriate control to add the selected movies to their basket.

### 4. Shopping Basket

The Shopping Basket section displays the movies selected by the customer.

The application provides functionality to:

- Add selected movies from the Available Films list.
- Remove movies from the shopping basket and return them to the available movies list.
- Display the current number of movies in the basket.

The shopping basket has a maximum capacity of five movies. Its title displays the current number of selected movies in the following format:

**Shopping Basket (0/5)**

The application must prevent users from adding more than five movies.

### 5. Progress Bar

A Progress Bar component is used to indicate how much of the purchase form has been completed.

The progress is calculated based on the completion of the three required customer information fields and the selection of at least one movie for the shopping basket.

Each completed requirement contributes 25% to the total progress:

- Name completed – 25%.
- Email completed – 25%.
- Username completed – 25%.
- At least one movie added to the basket – 25%.

The Progress Bar changes its appearance depending on the completion percentage:

- **Yellow** – when the progress is below 100%.
- **Green** – when all required conditions are fulfilled (100%).

### 6. Form Validation and Purchase

When the customer clicks the Buy button, the application checks whether all required information has been provided and whether the shopping basket contains at least one movie.

If any required information is missing, or the basket is empty, the corresponding field or section is visually highlighted with a red border to indicate that user input is required.

When all validation conditions are satisfied, the purchase can proceed and a jQuery UI Dialog is displayed to provide purchase confirmation.

## Tools and Technologies

- HTML5
- CSS3
- JavaScript
- jQuery
- jQuery UI

## UI Components and Concepts

The exercise demonstrates the practical implementation of several user interface components and interaction patterns:

- Autocomplete
- Categorized suggestions
- Selectable movie lists
- Shopping basket management
- Progress Bar
- Form validation
- Dialog

## Learning Objectives

Through this exercise, the following concepts are practiced:

- Building structured web interfaces using HTML.
- Styling interface components using CSS.
- Implementing interactive functionality with JavaScript and jQuery.
- Working with jQuery UI widgets.
- Managing user selections and dynamically updating interface elements.
- Implementing form validation and providing visual feedback.
- Creating a more interactive and user-friendly purchasing experience.

---
