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
        let index = newList.indexOf(project);
        newList.splice(index, 1);
        newList = JSON.stringify(newList);
        localStorage.projects = newList;
        }
    return {addProject, removeProject};
}

function makeTaskManager() {
    const addTask = function(task, project) {
        console.log(project);
        let updatedProject = project;
        updatedProject.tasks.push(task);
        console.log(updatedProject);
        let currentProjects = JSON.parse(localStorage.projects);
        console.log(currentProjects);
        let index = -1;
        for (let i=0; i<currentProjects.length; i++) {
            if (currentProjects[i].title == updatedProject.title) {
                index = i;
            }
        }
        console.log(index);
        currentProjects[index] = updatedProject;
        console.log(currentProjects);
        localStorage.projects = JSON.stringify(currentProjects);
        console.log(localStorage.projects);
    }
    return {addTask};
}

let projectManager = makeProjectManager();
let taskManager = makeTaskManager();

export {projectManager, taskManager};