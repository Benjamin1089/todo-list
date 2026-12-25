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

let projectManager = makeProjectManager();

export {projectManager};