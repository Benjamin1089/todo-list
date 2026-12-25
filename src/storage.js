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
    return {addProject};
}

let projectManager = makeProjectManager();

export {projectManager};