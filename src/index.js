import {taskMaker, projectMaker} from "./todos.js";
import {UI} from "./DOM.js";

let project1 = projectMaker("First Project", "Kitchen Stuff");
let project2 = projectMaker("Second Project", "Bathroom Stuff");
let project3 = projectMaker("Third Project", "General Stuff");
let projects = [project1, project2, project3];

UI.displayProjects(projects);