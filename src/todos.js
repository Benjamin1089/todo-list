const taskMaker = function(title, description, dueDate, priority, project) {
    let task = {title, description, dueDate, priority};
    project.tasks.push(task);
    return task;
}

const projectMaker = function(title) {
    return {title, tasks:[]};
}

export {taskMaker, projectMaker};