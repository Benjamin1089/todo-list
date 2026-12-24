import {taskMaker, projectMaker} from "./todos.js";

const makeUI = function() {
    const displayProjects = function(projectList) {
        const container = document.querySelector("#content");
        container.innerHTML = '';
        for (let i=0; i<projectList.length; i++) {
            let card = document.createElement("div");
            let title = document.createElement("h2");
            let description = document.createElement("p");
            let expand = document.createElement("button");
            title.textContent = projectList[i].title;
            description.textContent = projectList[i].description;
            expand.textContent = 'See Tasks';
            expand.addEventListener("click", function() {
                UI.displayProjectDetails(projectList[i]);
            });
            card.append(title);
            card.append(description);
            card.append(expand);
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
            UI.displayProjects(document.projects);
        });
        let list = document.createElement("ul");
        title.textContent = project.title;
        let tasks = project.tasks;
        for (let i=0; i<tasks.length; i++) {
            let item = document.createElement("li");
            let subtitle = document.createElement("h3");
            let dueDate = document.createElement("p");
            let expand = document.createElement("button");
            subtitle.textContent = tasks[i].title;
            dueDate.textContent = `Due: ${tasks[i].dueDate}`;
            expand.textContent = 'Show Details';
            expand.addEventListener("click", function() {
                UI.displayTaskDetails(tasks[i]);
            })
            item.classList.add("oneLine");
            item.append(subtitle);
            item.append(dueDate);
            item.append(expand);
            list.append(item);
        }
        container.append(back);
        container.append(title);
        container.append(list);
    }
    const displayTaskDetails = function(task) {
        const container = document.querySelector("#content");
        container.innerHTML = '';
        const back = document.createElement("button");
        let title = document.createElement("h2");
        let dueDate = document.createElement("p");
        let priority = document.createElement("p");
        let description = document.createElement("p");
        back.classList.add("back");
        back.addEventListener("click", function() {
            displayProjectDetails(document.project1);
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
            document.projects.push(newProject);
            UI.displayNav();
            UI.displayProjects(document.projects);
        })
        inputs.append(nameLabel, nameInput, descriptionLabel, descriptionInput, submitButton);
        container.append(inputs);
    }
    return {displayProjects, displayProjectDetails, displayTaskDetails, displayNav, displayNewProject};
}

let UI = makeUI();
export {UI};