import {taskMaker, projectMaker} from "./todos.js";
import {UI} from "./DOM.js";
import {projectManager} from "./storage.js";

document.project1 = projectMaker("First Project", "Kitchen Stuff");
let project2 = projectMaker("Second Project", "Bathroom Stuff");
let project3 = projectMaker("Third Project", "General Stuff");
projectManager.addProject(document.project1);
projectManager.addProject(project2);
projectManager.addProject(project3);
let task1 = taskMaker("Task 1", "Some random thing", "Jan 20", 3, document.project1);
let task2 = taskMaker("Task 2", "Some other random thing", "Feb 9", 3, document.project1);
let task3 = taskMaker("Task 3", "Yet antoher random thing", "Mar 12", 3, project2);

UI.displayNav();
UI.displayProjects(JSON.parse(localStorage.projects));