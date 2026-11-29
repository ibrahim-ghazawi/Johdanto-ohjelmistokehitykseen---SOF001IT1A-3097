# Task management

A simple browser-based task management application 

The application allows users to add tasks, update their status, view all tasks, and display a summary of task progress.

## Features

- Add a task
- View the task list
- Update a task to **Not started**, **In progress**, or **Done**
- Record creation and update times
- Display task counts and a progress message

## Live demo

[Open the app on GitHub Pages](https://ibrahim-ghazawi.github.io/Johdanto-ohjelmistokehitykseen---SOF001IT1A-3097/)

## Getting started

No installation or build step is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/ibrahim-ghazawi/Johdanto-ohjelmistokehitykseen---SOF001IT1A-3097.git
   ```

2. Open `index.html` in a web browser.

Tasks are stored in memory for the current browser session. Refreshing or closing the page clears the task list.

## Project structure

- `index.html` - User interface and application logic
- `addTask.js` - Adds new tasks
- `refreshTaskList.js` - Renders the task list
- `updateTask.js` - Updates task status
- `reports.js` - Creates task status reports

## Usage

1. Enter a task name and select **Add task**.
2. Enter an existing task name, choose a status, and select **Update task**.
3. Select **Show Summary** to view the number of tasks in each status.
