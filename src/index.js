import {taskMaker, projectMaker} from "./todos.js";
import {UI} from "./DOM.js";

let project1 = projectMaker("First Project");
let project2 = projectMaker("Second Project");
let project3 = projectMaker("Third Project");
let projects = [project1, project2, project3];

UI.displayProjects(projects);