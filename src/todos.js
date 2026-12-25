import {projectManager, taskManager} from "./storage.js";

const taskMaker = function(title, description, dueDate, priority, project) {
    let task = {title, description, dueDate, priority};
    taskManager.addTask(task, project);
    return task;
}

const projectMaker = function(title, description) {
    let project = {title, description, tasks:[]};
    projectManager.addProject(project);
    return project;
}

export {taskMaker, projectMaker};