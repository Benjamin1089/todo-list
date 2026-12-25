import {taskMaker, projectMaker} from "./todos.js";
import {UI} from "./DOM.js";
import {projectManager} from "./storage.js";
let projectList = JSON.parse(localStorage.projects);
let task1 = taskMaker("Task 1", "Some random thing", "Jan 20", 3, projectList[0]);
let task2 = taskMaker("Task 2", "Some other random thing", "Feb 9", 3, projectList[1]);
let task3 = taskMaker("Task 3", "Yet antoher random thing", "Mar 12", 3, projectList[2]);
projectManager.removeProject(JSON.parse(localStorage.projects)[2]);

UI.displayNav();
UI.displayProjects(JSON.parse(localStorage.projects));