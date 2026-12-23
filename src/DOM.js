const makeUI = function() {
    const displayProjects = function(projectList) {
        for (let i=0; i<projectList.length; i++) {
            let card = document.createElement("div");
            let title = document.createElement("h2");
            let description = document.createElement("p");
            let expand = document.createElement("button");
            title.textContent = projectList[i].title;
            description.textContent = projectList[i].description;
            expand.textContent = 'See Tasks';
            card.append(title);
            card.append(description);
            card.append(expand);
            card.classList.add("projectCard");
            const container = document.querySelector("#content");
            container.append(card);
        }
    }
    const displayProjectDetails = function(project) {
        let title = document.createElement("h2");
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
            item.append(subtitle);
            item.append(dueDate);
            item.append(expand);
            list.append(item);
        }
        const container = document.querySelector("#content");
        container.append(title);
        container.append(list);
    }
    return {displayProjects, displayProjectDetails};
}

let UI = makeUI();
export {UI};