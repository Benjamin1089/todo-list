function makeProjectManager() {
    const addProject = function(project) {
        let newList;
        if (localStorage.projects == undefined) {
            newList = [];
        } else {
            newList = JSON.parse(localStorage.projects);
        }
        newList.push(project);
        newList = JSON.stringify(newList);
        localStorage.projects = newList;
    }
    const removeProject = function(project) {
        let newList = JSON.parse(localStorage.projects);
        console.log(newList);
        let index;
        for (let i=0; i<newList.length; i++) {
            if (project.title == newList[i].title) {
                index = i;
            }
        }
        console.log(index);
        newList.splice(index, 1);
        console.log(newList);
        newList = JSON.stringify(newList);
        localStorage.projects = newList;
        }
    return {addProject, removeProject};
}

function makeTaskManager() {
    const addTask = function(task, project) {
        let updatedProject = project;
        updatedProject.tasks.push(task);
        let currentProjects = JSON.parse(localStorage.projects);
        let index = -1;
        for (let i=0; i<currentProjects.length; i++) {
            if (currentProjects[i].title == updatedProject.title) {
                index = i;
            }
        }
        currentProjects[index] = updatedProject;
        localStorage.projects = JSON.stringify(currentProjects);
    }
    const removeTask = function(task, project) {
        let updatedProject = project;
        let spliceIndex = updatedProject.tasks.indexOf(task);
        updatedProject.tasks.splice(spliceIndex, 1);
        let currentProjects = JSON.parse(localStorage.projects);
        let index = -1;
        for (let i=0; i<currentProjects.length; i++) {
            if (currentProjects[i].title == updatedProject.title) {
                index = i;
            }
        }
        currentProjects[index] = updatedProject;
        localStorage.projects = JSON.stringify(currentProjects);
    }
    return {addTask, removeTask};
}

let projectManager = makeProjectManager();
let taskManager = makeTaskManager();

export {projectManager, taskManager};