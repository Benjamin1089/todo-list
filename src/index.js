import {taskMaker, projectMaker} from "./todos.js";

let project = projectMaker("General Tasks");
let task = taskMaker("Clean Room", "Declutter the bedroom so the floor is traversable", "January 3rd 2027", 3, project);
console.log(task);
console.log(project);
console.log(new Date(2020, 5, 23));