import {taskMaker, projectMaker} from "./todos.js";
import {UI} from "./DOM.js";
import {projectManager, taskManager} from "./storage.js";

let projectList = JSON.parse(localStorage.projects);


UI.displayNav();
UI.displayProjects(JSON.parse(localStorage.projects));