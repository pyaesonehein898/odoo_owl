/** @odoo-module **/

import { Component, useState, onWillStart, useRef } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";

class TodoTasks extends Component {
    static template = "owl.TodoList";

    setup() {
        this.orm = useService("orm");
        this.state = useState({
            task: { name: "", description: "", completed: false },
            taskList: [],
            isEdit: false,
            activeId: false,
        });
        this.model = "todo.app";
        this.searchInput = useRef("search-input")

        onWillStart(async () => {
            await this.getAllTasks();
            console.log("Tasks loaded:", this.state.taskList);
        });
    }

    async getAllTasks() {
        this.state.taskList = await this.orm.searchRead(
            this.model,
            [],
            ["name", "is_done"]
        );
    }

    addTask() {
        this.resetForm();
        this.isEdit = false;
        this.activeId = false;
    }

    resetForm() {
        this.state.task = { name: "", description: "", is_done: false };
    }

    editTask(task) {
        this.state.activeId = task.id
        this.state.isEdit = true
        this.state.task = {...task}
    }

    async saveTask() {
        if (!this.state.isEdit) {
            await this.orm.create(this.model, [this.state.task]);
            this.resetForm();
        }else {
            console.log(this.state.activeId)
            await this.orm.write(this.model,[this.state.activeId],this.state.task)
        }

        await this.getAllTasks();
    }

    async deleteTask(task) {
        await this.orm.unlink(this.model,[task.id])
        await this.getAllTasks()
    }

    async searchTasks () {
        const text = this.searchInput.el.value
        this.state.taskList = await this.orm.searchRead(this.model, [['name','ilike',text]], ["name", "description", "is_done"])
    }

    async toggleTask(event, task) {
        await this.orm.write(this.model, [task.id], { is_done: event.target.checked });
        await this.getAllTasks();
    }
}

registry.category("actions").add("todo_app.tasks_action", TodoTasks);
