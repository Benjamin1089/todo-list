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
    return {displayProjects, displayProjectDetails};
}

let UI = makeUI();
export {UI};