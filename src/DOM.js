import {taskMaker, projectMaker} from "./todos.js";
import {projectManager, taskManager} from "./storage.js";

const makeUI = function() {
    const displayProjects = function(projectList) {
        const container = document.querySelector("#content");
        container.innerHTML = '';
        for (let i=0; i<projectList.length; i++) {
            let card = document.createElement("div");
            let title = document.createElement("h2");
            let description = document.createElement("p");
            let expand = document.createElement("button");
            let trash = document.createElement("button");
            title.textContent = projectList[i].title;
            description.textContent = projectList[i].description;
            expand.textContent = 'See Tasks';
            expand.addEventListener("click", function() {
                UI.displayProjectDetails(projectList[i]);
            });
            trash.textContent = 'Delete Project';
            trash.classList.add("deleteButton");
            trash.addEventListener("click", function(){
                console.log(projectList[i]);
                projectManager.removeProject(projectList[i]);
                UI.displayProjects(JSON.parse(localStorage.projects));
            });
            card.append(title);
            card.append(description);
            card.append(expand);
            card.append(trash);
            card.classList.add("projectCard");
            container.append(card);
        }
    }
    const displayProjectDetails = function(project) {
        const container = document.querySelector("#content");
        container.innerHTML = '';
        let back = document.createElement("button");
        let title = document.createElement("h2");
        back.textContent = 'View All Projects';
        back.classList.add("back");
        back.addEventListener("click", function() {
            UI.displayProjects(JSON.parse(localStorage.projects));
        });
        let list = document.createElement("ul");
        title.textContent = project.title;
        let tasks = project.tasks;
        for (let i=0; i<tasks.length; i++) {
            let item = document.createElement("li");
            let subtitle = document.createElement("h3");
            let dueDate = document.createElement("p");
            let expand = document.createElement("button");
            let trash = document.createElement("button");
            subtitle.textContent = tasks[i].title;
            dueDate.textContent = `Due: ${tasks[i].dueDate}`;
            expand.textContent = 'Show Details';
            expand.addEventListener("click", function() {
                let index;
                for (let i=0; i<JSON.parse(localStorage.projects).length; i++) {
                    if (JSON.parse(localStorage.projects)[i].title == project.title) {
                        index = i;
                    }
                }
                UI.displayTaskDetails(tasks[i], index);
            });
            trash.textContent = 'Delete Task';
            trash.classList.add("deleteButton");
            trash.addEventListener("click", function() {
                project.tasks.splice(i, 1);
                UI.displayProjectDetails(project);
            });
            item.classList.add("oneLine");
            item.append(subtitle);
            item.append(dueDate);
            item.append(expand);
            item.append(trash);
            list.append(item);
        }
        container.append(back);
        container.append(title);
        container.append(list);
    }
    const displayTaskDetails = function(task, parentID) {
        const container = document.querySelector("#content");
        container.innerHTML = '';
        const back = document.createElement("button");
        let title = document.createElement("h2");
        let dueDate = document.createElement("p");
        let priority = document.createElement("p");
        let description = document.createElement("p");
        back.classList.add("back");
        back.addEventListener("click", function() {
            displayProjectDetails(JSON.parse(localStorage.projects)[parentID]);
        });
        back.textContent = 'View All Tasks In This Project';
        title.textContent = task.title;
        dueDate.textContent = `Due ${task.dueDate}`;
        priority.textContent = `Priority ${task.priority}`;
        description.textContent = task.description;
        container.append(back);
        container.append(title);
        container.append(dueDate);
        container.append(priority);
        container.append(description);
    }
    const displayNav = function() {
        const container = document.querySelector("header");
        container.innerHTML = '';
        let greeting = document.createElement("h1");
        let newTask = document.createElement("button");
        let newProject = document.createElement("button");
        greeting.textContent = 'Welcome, USER';
        newTask.textContent = 'New Task';
        newTask.addEventListener("click", function() {
            UI.displayNewTodo();
        });
        newProject.textContent = 'New Project';
        newProject.addEventListener("click", function() {
            UI.displayNewProject();
        })
        container.append(greeting);
        container.append(newTask);
        container.append(newProject);
    }
    const displayNewProject = function() {
        const container = document.querySelector("header");
        container.innerHTML = '';
        let inputs = document.createElement("form");
        let nameLabel = document.createElement("label");
        let nameInput = document.createElement("input");
        let descriptionLabel = document.createElement("label");
        let descriptionInput = document.createElement("input");
        let submitButton = document.createElement("button");
        nameLabel.textContent = 'Project Name: ';
        nameLabel.setAttribute("for", "nameInput");
        nameInput.setAttribute("id", "nameInput");
        descriptionLabel.textContent = 'Project Description: ';
        descriptionLabel.setAttribute("for", "descriptionInput");
        descriptionInput.setAttribute("id", "descriptionInput");
        submitButton.textContent = 'Create Project!';
        submitButton.classList.add("submit");
        submitButton.addEventListener("click", function() {
            event.preventDefault();
            let newProject = projectMaker(nameInput.value, descriptionInput.value);
            UI.displayNav();
            UI.displayProjects(JSON.parse(localStorage.projects));
        })
        inputs.append(nameLabel, nameInput, descriptionLabel, descriptionInput, submitButton);
        container.append(inputs);
    }
    const displayNewTodo = function() {
        const container = document.querySelector("header");
        container.innerHTML = '';
        let inputs = document.createElement("form");
        let nameLabel = document.createElement("label");
        let nameInput = document.createElement("input");
        let descriptionLabel = document.createElement("label");
        let descriptionInput = document.createElement("input");
        let dueDateLabel = document.createElement("label");
        let dueDateInput = document.createElement("input");
        let priorityLabel = document.createElement("label");
        let priorityInput = document.createElement("input");
        let projectLabel = document.createElement("label");
        let projectInput = document.createElement("select");
        let submitButton = document.createElement("button");
        nameLabel.textContent = 'Task Name: ';
        nameLabel.setAttribute("for", "nameInput");
        nameInput.setAttribute("id", "nameInput");
        descriptionLabel.textContent = 'Task Description: ';
        descriptionLabel.setAttribute("for", "descriptionInput");
        descriptionInput.setAttribute("id", "descriptionInput");
        dueDateLabel.textContent = 'Day Due: ';
        dueDateLabel.setAttribute("for", "dayInput");
        dueDateInput.setAttribute("id", "dayInput");
        dueDateInput.setAttribute("type", "date");
        priorityLabel.textContent = 'Priority Level:';
        priorityLabel.setAttribute("for", "priorityInput");
        priorityInput.setAttribute("id", "priorityInput");
        priorityInput.setAttribute("type", "number");
        projectLabel.textContent = 'In Project: ';
        projectLabel.setAttribute("for", "projectInput");
        projectInput.setAttribute("id", "projectInput");
        for (let i=0; i < JSON.parse(localStorage.projects).length; i++) {
            let option = document.createElement("option");
            option.textContent = JSON.parse(localStorage.projects)[i].title;
            option.setAttribute("value", i);
            projectInput.append(option);
        }
        submitButton.textContent = 'Create Task!';
        submitButton.classList.add("submit");
        submitButton.addEventListener("click", function() {
            event.preventDefault();
            taskMaker(nameInput.value, descriptionInput.value, dueDateInput.value, priorityInput.value, JSON.parse(localStorage.projects)[projectInput.value]);
            UI.displayNav();
            UI.displayProjects(JSON.parse(localStorage.projects));
        })
        inputs.append(nameLabel, nameInput, descriptionLabel, descriptionInput, dueDateLabel, dueDateInput, priorityLabel, priorityInput, projectLabel, projectInput, submitButton);
        container.append(inputs);
    }
    return {displayProjects, displayProjectDetails, displayTaskDetails, displayNav, displayNewProject, displayNewTodo};
}

let UI = makeUI();
export {UI};