const taskMaker = function(title, description, dueDate, priority, project) {
    let task = {title, description, dueDate, priority};
    project.tasks.push(task);
    return task;
}

const projectMaker = function(title, description) {
    return {title, description, tasks:[]};
}

export {taskMaker, projectMaker};